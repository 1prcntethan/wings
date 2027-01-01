import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { MemberRow } from "../components/memberrow.jsx";
import { SquadRankCard } from "../components/squadrank.jsx";
import { SquadStats } from "../components/squadstats.jsx";
import { useAuth } from "../config/auth-context.jsx";
import { formatDate, getFitnessDateObject, getUserDoc } from "../config/firestore.js";
import {
  SQUAD_COPY,
  createSquad,
  loadOwnSquad,
  squadErrorMessage,
  syncSquadSummary,
} from "../config/squads.js";
import { reportError } from "../config/sentry.js";
import { previewSquadHome, squadPreviewScreen } from "../utilites/squadpreview.js";
import {
  displayedStreakValue,
  last14Range,
  normalizeInviteCode,
  normalizeSquadName,
  rankMembers,
  squadGroupRank,
  squadNameError,
  squadOverview,
  sumWindow,
  thisWeekRange,
  trainedOnDay,
} from "../utilites/squadstats.js";
import "./settings.css";
import "./squad.css";

function memberSlice(member, range, todayKey) {
  const slice = sumWindow(member.stats, range.start, range.end);
  return {
    days: slice.days,
    minutes: Math.round((slice.seconds || 0) / 60),
    streak: displayedStreakValue(member.streak, todayKey),
  };
}

export function Squad() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const preview = squadPreviewScreen();
  const uid = currentUser?.uid || "";
  const [status, setStatus] = useState(preview ? "ready" : "loading");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(() => (
    preview === "home" || preview === "invite" ? previewSquadHome() : null
  ));
  const [username, setUsername] = useState(preview ? "ada" : "");
  const [name, setName] = useState(preview === "create" ? "morning crew" : "");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [retry, setRetry] = useState(0);
  const [range, setRange] = useState("week");

  useEffect(() => {
    if (preview || !uid) return undefined;
    let cancelled = false;

    async function load() {
      try {
        await syncSquadSummary(uid).catch((syncError) => {
          reportError(syncError, { where: "squad-sync" });
        });
        const next = await loadOwnSquad(uid);
        const profile = await getUserDoc(uid);
        if (cancelled) return;
        setLoaded(next);
        setUsername(typeof profile?.username === "string" ? profile.username : "");
        setStatus("ready");
      } catch (loadError) {
        reportError(loadError, { where: "squad-load" });
        if (!cancelled) {
          setStatus("error");
          setError("Couldn't load your squad.");
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [uid, retry, preview]);

  async function handleCreate(event) {
    event.preventDefault();
    if (busy) return;
    const next = normalizeSquadName(name);
    setName(next);
    const problem = squadNameError(next);
    if (!next) {
      setFormError(SQUAD_COPY.name);
      return;
    }
    if (problem) {
      setFormError(problem);
      return;
    }
    if (!username) {
      setFormError(SQUAD_COPY.username);
      return;
    }
    setBusy(true);
    setFormError("");
    try {
      await createSquad(uid, next);
      setName("");
      setRetry((count) => count + 1);
    } catch (createError) {
      setFormError(squadErrorMessage(createError));
    } finally {
      setBusy(false);
    }
  }

  const todayKey = formatDate(getFitnessDateObject());
  const window = range === "last14" ? last14Range(todayKey) : thisWeekRange(todayKey);
  const squad = loaded?.squad || null;
  const members = rankMembers(loaded?.members || [], window, todayKey);
  const overview = squadOverview(loaded?.members || [], window, todayKey);
  const group = squadGroupRank(loaded?.members || [], todayKey);
  const viewerId = loaded?.uid || uid;

  return (
    <>
      <Navbar />
      <main className="squad-page" data-screen={squad ? "squad-home" : "squad-empty"} data-ready={status}>
        {!squad && <p className="squad-kicker">squad</p>}
        {status === "loading" && <p className="squad-note">Loading your squad...</p>}
        {status === "error" && (
          <>
            <p className="squad-error">{error}</p>
            <div className="squad-actions">
              <button type="button" className="settings-button settings-button--quiet" onClick={() => { setStatus("loading"); setRetry((count) => count + 1); }}>
                retry
              </button>
            </div>
          </>
        )}
        {status === "ready" && !squad && (
          <>
            <h1 className="squad-title">start a squad</h1>
            <p className="squad-lead">
              Invite up to 10 people. They'll see your handle, rank, streak, and this week's training. Not your workouts.
            </p>
            {!username && (
              <p className="squad-error">
                {SQUAD_COPY.username}{" "}
                <Link to="/settings">pick a username</Link>
              </p>
            )}
            <form className="squad-card" onSubmit={handleCreate}>
              <h2>create</h2>
              <label className="settings-label" htmlFor="squad-name">squad name</label>
              <input
                id="squad-name"
                className="settings-input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={30}
                autoComplete="off"
              />
              <p className="squad-note">{SQUAD_COPY.name}</p>
              {formError && <p className="squad-error">{formError}</p>}
              <div className="squad-actions">
                <button type="submit" className="settings-button settings-button--primary" disabled={busy || !username}>
                  {busy ? "saving..." : "create squad"}
                </button>
              </div>
            </form>
            <form
              className="squad-card"
              onSubmit={(event) => {
                event.preventDefault();
                const next = normalizeInviteCode(code);
                if (!next) {
                  setFormError(SQUAD_COPY.code);
                  return;
                }
                navigate(`/squad/join/${next}`);
              }}
            >
              <h2>join with a code</h2>
              <label className="settings-label" htmlFor="squad-code">invite code</label>
              <input
                id="squad-code"
                className="settings-input"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                autoCapitalize="none"
                autoComplete="off"
                maxLength={12}
              />
              <div className="squad-actions">
                <button type="submit" className="settings-button settings-button--quiet">
                  continue
                </button>
              </div>
            </form>
          </>
        )}
        {status === "ready" && squad && (
          <div className="squad-overview">
            <div className="squad-banner">
              <div className="squad-head">
                <div className="squad-head-copy">
                  <p className="squad-kicker">squad</p>
                  <h1 className="squad-title">{squad.name}</h1>
                  <p className="squad-lead">
                    {squad.memberCount || members.length}/{squad.maxMembers || 10} members
                  </p>
                </div>
                <Link
                  to="/squad/settings"
                  className="settings-button settings-button--primary squad-manage-link"
                >
                  manage squad
                </Link>
              </div>
              <SquadRankCard group={group} />
            </div>
            <div className="squad-toggle" role="group" aria-label="Time range">
              <button type="button" aria-pressed={range === "week"} onClick={() => setRange("week")}>
                this week
              </button>
              <button type="button" aria-pressed={range === "last14"} onClick={() => setRange("last14")}>
                last 14 days
              </button>
            </div>
            <section className="squad-card squad-board" aria-label="Leaderboard">
              <h2>leaderboard</h2>
              <ol>
                {members.map((member, index) => {
                  const line = memberSlice(member, window, todayKey);
                  const id = member.uid || member.id;
                  return (
                    <MemberRow
                      key={id}
                      place={index + 1}
                      username={member.username}
                      avatarId={member.avatarId}
                      rankName={member.rank}
                      days={line.days}
                      minutes={line.minutes}
                      streak={line.streak}
                      trainedToday={trainedOnDay(member.stats, todayKey)}
                      you={id === viewerId}
                    />
                  );
                })}
              </ol>
            </section>
            <SquadStats overview={overview} members={members} period={window} todayKey={todayKey} />
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
