import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Loading } from "../components/loading.jsx";
import { useAuth } from "../config/auth-context.jsx";
import { getUserDoc } from "../config/firestore.js";
import {
  SQUAD_COPY,
  getInvite,
  getSquadPreview,
  joinSquad,
  readPendingSquadCode,
  squadErrorMessage,
  writePendingSquadCode,
} from "../config/squads.js";
import { reportError } from "../config/sentry.js";
import { squadPreviewScreen } from "../utilites/squadpreview.js";
import { isInviteCode, normalizeInviteCode } from "../utilites/squadstats.js";
import "./settings.css";
import "./squad.css";

export function SquadJoin() {
  const { code: rawCode } = useParams();
  const code = normalizeInviteCode(rawCode || "");
  const { currentUser, loading, dbReady } = useAuth();
  const navigate = useNavigate();
  const preview = squadPreviewScreen();
  const [status, setStatus] = useState(preview === "join" ? "ready" : "loading");
  const [invite, setInvite] = useState(preview === "join" ? {
    code: "joinprev",
    squadName: "morning crew",
    active: true,
    memberCount: 4,
  } : null);
  const [username, setUsername] = useState(preview === "join" ? "bea" : "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (preview === "join") return undefined;
    if (loading || !dbReady) return undefined;
    if (!currentUser) {
      if (isInviteCode(code)) writePendingSquadCode(code);
      return undefined;
    }
    if (readPendingSquadCode() === code) writePendingSquadCode("");
    if (!isInviteCode(code)) return undefined;

    let cancelled = false;

    async function load() {
      try {
        const [nextInvite, profile] = await Promise.all([
          getInvite(code),
          getUserDoc(currentUser.uid),
        ]);
        if (cancelled) return;
        if (!nextInvite) {
          setStatus("error");
          setError(SQUAD_COPY.code);
          return;
        }
        if (nextInvite.active !== true) {
          setStatus("error");
          setError(SQUAD_COPY.inactive);
          return;
        }
        const previewSquad = await getSquadPreview(code);
        if (cancelled) return;
        if (!previewSquad) {
          setStatus("error");
          setError(SQUAD_COPY.deleted);
          return;
        }
        setInvite({
          ...nextInvite,
          ...previewSquad,
          squadName: previewSquad.squadName || nextInvite.squadName,
        });
        setUsername(typeof profile?.username === "string" ? profile.username : "");
        setStatus("ready");
      } catch (loadError) {
        reportError(loadError, { where: "squad-join" });
        if (!cancelled) {
          setStatus("error");
          setError("Couldn't open that invite.");
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [code, currentUser, loading, dbReady, preview]);

  async function handleJoin() {
    if (busy || !currentUser) return;
    if (!username) {
      setError(SQUAD_COPY.username);
      return;
    }
    setBusy(true);
    setError("");
    try {
      await joinSquad(currentUser.uid, code);
      writePendingSquadCode("");
      navigate("/squad", { replace: true });
    } catch (joinError) {
      setError(squadErrorMessage(joinError));
      setBusy(false);
    }
  }

  if (!preview && (loading || !dbReady)) return <Loading />;
  if (!preview && !currentUser) return <Navigate to="/login" replace />;
  if (!preview && !isInviteCode(code)) {
    return (
      <>
        <Navbar />
        <main className="squad-page" data-screen="squad-join" data-ready="error">
          <p className="squad-kicker">join a squad</p>
          <h1 className="squad-title">invite</h1>
          <p className="squad-error">{SQUAD_COPY.code}</p>
          <p className="squad-note"><Link to="/squad">back to your squad</Link></p>
        </main>
        <Footer />
      </>
    );
  }

  const count = invite?.memberCount;
  const countLabel = Number.isFinite(count) ? `${count} members so far. ` : "";

  return (
    <>
      <Navbar />
      <main className="squad-page" data-screen="squad-join" data-ready={status}>
        <p className="squad-kicker">join a squad</p>
        {status === "loading" && <p className="squad-note">Opening the invite...</p>}
        {status === "error" && (
          <>
            <h1 className="squad-title">invite</h1>
            <p className="squad-error">{error}</p>
            <p className="squad-note"><Link to="/squad">back to your squad</Link></p>
          </>
        )}
        {status === "ready" && invite && (
          <>
            <h1 className="squad-title">{invite.squadName || "squad"}</h1>
            <p className="squad-lead">
              {countLabel}Members see your handle, rank, streak, days trained, workouts, sets, minutes, and skill counts. They don't see your email or individual workouts.
            </p>
            {!username && (
              <p className="squad-error">
                {SQUAD_COPY.username}{" "}
                <Link to="/settings" state={{ inviteCode: code, inviteUid: currentUser?.uid }}>
                  pick a username
                </Link>
              </p>
            )}
            {error && <p className="squad-error">{error}</p>}
            <div className="squad-actions">
              <button
                type="button"
                className="settings-button settings-button--primary"
                onClick={handleJoin}
                disabled={busy || !username}
              >
                {busy ? "joining..." : "join"}
              </button>
              <Link className="settings-button settings-button--quiet" to="/squad">
                not now
              </Link>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
