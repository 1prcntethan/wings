import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { InviteCard } from "../components/invitecard.jsx";
import { MemberRow } from "../components/memberrow.jsx";
import { SquadConfirm } from "../components/squadconfirm.jsx";
import { useAuth } from "../config/auth-context.jsx";
import { formatDate, getFitnessDateObject } from "../config/firestore.js";
import {
  SQUAD_COPY,
  deleteSquad,
  leaveSquad,
  loadOwnSquad,
  removeMember,
  renameSquad,
  resetInvite,
  squadErrorMessage,
  transferOwnership,
} from "../config/squads.js";
import { reportError } from "../config/sentry.js";
import { previewSquadHome, squadPreviewScreen } from "../utilites/squadpreview.js";
import {
  displayedStreakValue,
  normalizeSquadName,
  squadNameError,
  sumWindow,
  thisWeekRange,
} from "../utilites/squadstats.js";
import "./settings.css";
import "./squad.css";

export function SquadSettings() {
  const { currentUser } = useAuth();
  const preview = squadPreviewScreen();
  const showPreview = preview === "home" || preview === "manage" || preview === "invite";
  const uid = currentUser?.uid || (showPreview ? "preview-ada" : "");
  const [status, setStatus] = useState(showPreview ? "ready" : "loading");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(() => (showPreview ? previewSquadHome() : null));
  const [name, setName] = useState(showPreview ? "morning crew" : "");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");
  const [confirm, setConfirm] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (showPreview || !uid) return undefined;
    let cancelled = false;
    loadOwnSquad(uid)
      .then((next) => {
        if (cancelled) return;
        setLoaded(next);
        setName(next?.squad?.name || "");
        setStatus(next?.squad ? "ready" : "empty");
      })
      .catch((loadError) => {
        reportError(loadError, { where: "squad-settings" });
        if (!cancelled) {
          setStatus("error");
          setError("Couldn't load your squad.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [uid, retry, showPreview]);

  const squad = loaded?.squad || null;
  const isOwner = Boolean(squad && (squad.ownerUid === uid || loaded?.pointer?.role === "owner"));
  const todayKey = formatDate(getFitnessDateObject());
  const week = thisWeekRange(todayKey);

  async function run(action) {
    setBusy(true);
    setFormError("");
    setNote("");
    try {
      await action();
      setConfirm(null);
      setRetry((count) => count + 1);
    } catch (actionError) {
      setFormError(squadErrorMessage(actionError));
      setBusy(false);
      return;
    }
    setBusy(false);
  }

  async function handleRename(event) {
    event.preventDefault();
    const next = normalizeSquadName(name);
    setName(next);
    const problem = squadNameError(next);
    if (!next || problem) {
      setFormError(problem || SQUAD_COPY.name);
      return;
    }
    await run(async () => {
      await renameSquad(uid, next);
      setNote("Name saved.");
    });
  }

  function ask(next) {
    setFormError("");
    setConfirm(next);
  }

  return (
    <>
      <Navbar />
      <main className="squad-page" data-screen="squad-manage" data-ready={status}>
        <Link className="squad-back" to="/squad">back</Link>
        <p className="squad-kicker">squad</p>
        <h1 className="squad-title">manage</h1>
        {status === "loading" && <p className="squad-note">Loading your squad...</p>}
        {status === "error" && (
          <>
            <p className="squad-error">{error}</p>
            <button type="button" className="settings-button settings-button--quiet" onClick={() => { setStatus("loading"); setRetry((count) => count + 1); }}>
              retry
            </button>
          </>
        )}
        {status === "empty" && (
          <p className="squad-note">You're not in a squad. <Link to="/squad">Start or join one.</Link></p>
        )}
        {status === "ready" && squad && (
          <>
            <InviteCard
              code={squad.inviteCode}
              squadName={squad.name}
              canReset={isOwner}
              busy={busy}
              onReset={() => ask({
                kind: "reset",
                title: "reset the invite?",
                copy: "The old link and code stop working. Anyone with the new one can still join.",
                confirmLabel: "reset code",
              })}
            />
            {isOwner && (
              <form className="squad-card" onSubmit={handleRename}>
                <h2>name</h2>
                <label className="settings-label" htmlFor="squad-rename">squad name</label>
                <input
                  id="squad-rename"
                  className="settings-input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={30}
                />
                <div className="squad-actions">
                  <button type="submit" className="settings-button settings-button--primary" disabled={busy}>
                    {busy ? "saving..." : "save name"}
                  </button>
                </div>
              </form>
            )}
            <section className="squad-card" aria-label="Members">
              <h2>members</h2>
              <ol>
                {(loaded.members || []).map((member) => {
                  const id = member.uid || member.id;
                  const slice = sumWindow(member.stats, week.start, week.end);
                  const mine = id === uid;
                  const ownerRow = id === squad.ownerUid;
                  return (
                    <MemberRow
                      key={id}
                      place={ownerRow ? "★" : "·"}
                      username={member.username}
                      avatarId={member.avatarId}
                      rankName={member.rank}
                      note={member.role}
                      days={slice.days}
                      minutes={Math.round((slice.seconds || 0) / 60)}
                      streak={displayedStreakValue(member.streak, todayKey)}
                      you={mine}
                    >
                      {isOwner && !mine && (
                        <div className="squad-manage">
                          <button
                            type="button"
                            className="settings-button settings-button--quiet"
                            disabled={busy}
                            onClick={() => ask({
                              kind: "transfer",
                              memberId: id,
                              title: `make ${member.username} the owner?`,
                              copy: "You become a regular member. They can remove people and delete the squad.",
                              confirmLabel: "transfer",
                            })}
                          >
                            transfer
                          </button>
                          <button
                            type="button"
                            className="settings-button settings-button--danger"
                            disabled={busy}
                            onClick={() => ask({
                              kind: "remove",
                              memberId: id,
                              title: `remove ${member.username}?`,
                              copy: "They can rejoin later with a valid code.",
                              confirmLabel: "remove",
                            })}
                          >
                            remove
                          </button>
                        </div>
                      )}
                    </MemberRow>
                  );
                })}
              </ol>
            </section>
            <section className="squad-card">
              <h2>{isOwner ? "delete" : "leave"}</h2>
              {isOwner ? (
                <p className="squad-note">
                  Transfer ownership before you leave. Deleting removes the squad for everyone.
                </p>
              ) : (
                <p className="squad-note">Leaving deletes your summary from this squad.</p>
              )}
              <div className="squad-actions">
                {!isOwner && (
                  <button
                    type="button"
                    className="settings-button settings-button--danger"
                    disabled={busy}
                    onClick={() => ask({
                      kind: "leave",
                      title: "leave this squad?",
                      copy: "Your handle and weekly stats disappear for the others.",
                      confirmLabel: "leave",
                    })}
                  >
                    leave squad
                  </button>
                )}
                {isOwner && (
                  <button
                    type="button"
                    className="settings-button settings-button--danger-solid"
                    disabled={busy}
                    onClick={() => ask({
                      kind: "delete",
                      title: "delete this squad?",
                      copy: "Members lose the squad. This can't be undone.",
                      confirmLabel: "delete squad",
                    })}
                  >
                    delete squad
                  </button>
                )}
              </div>
              {confirm && (
                <SquadConfirm
                  title={confirm.title}
                  copy={confirm.copy}
                  confirmLabel={confirm.confirmLabel}
                  busy={busy}
                  onCancel={() => setConfirm(null)}
                  onConfirm={() => run(async () => {
                    if (confirm.kind === "reset") {
                      await resetInvite(uid);
                      setNote("New invite ready.");
                    } else if (confirm.kind === "transfer") {
                      await transferOwnership(uid, confirm.memberId);
                      setNote("Ownership transferred.");
                    } else if (confirm.kind === "remove") {
                      await removeMember(uid, confirm.memberId);
                      setNote("Member removed.");
                    } else if (confirm.kind === "leave") {
                      await leaveSquad(uid);
                    } else if (confirm.kind === "delete") {
                      await deleteSquad(uid);
                    }
                  })}
                />
              )}
            </section>
            {note && <p className="squad-ok">{note}</p>}
            {formError && <p className="squad-error">{formError}</p>}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
