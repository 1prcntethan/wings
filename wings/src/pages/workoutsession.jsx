import { useEffect, useReducer, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../config/auth-context.jsx";
import { saveLiveSession } from "../config/firestore.js";
import { clearDraft, openSession, writeDraft } from "../utilites/sessiondraft.js";
import {
  MAX_SESSION_MS,
  hasLoggedWork,
  sessionExceeded,
  sessionReducer,
} from "../utilites/livesession.js";
import { reportError } from "../config/sentry.js";
import { SessionPlan } from "./sessionplan.jsx";
import { SessionLive } from "./sessionlive.jsx";
import "./workoutsession.css";

export function WorkoutSession() {
  const { currentUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [session, dispatch] = useReducer(sessionReducer, location.state, (route) => openSession(currentUser?.uid, route));
  const [now, setNow] = useState(() => Date.now());
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [leaveTo, setLeaveTo] = useState(null);
  const savingLock = useRef(false);

  useEffect(() => {
    if (!location.state?.fresh) return;
    navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, location.state, navigate]);

  useEffect(() => {
    const untouched =
      session.phase === "planning" && session.exercises.length === 0 && session.startedAt == null;
    try {
      if (untouched) {
        clearDraft(session);
        return;
      }
      writeDraft(session);
    } catch {
      setSaveError("Couldn't keep a backup of this session on this device.");
    }
  }, [session]);

  useEffect(() => {
    if (session.phase !== "resting") return undefined;
    const check = () => {
      const current = Date.now();
      setNow(current);
      if (session.endsAt != null && current >= session.endsAt) {
        dispatch({ type: "restFinished", now: current });
      }
    };
    const id = window.setInterval(check, 250);
    const onVisible = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [session.phase, session.endsAt]);

  useEffect(() => {
    if (session.phase !== "exercising" && session.phase !== "resting") return undefined;
    const tick = () => {
      const current = Date.now();
      setNow(current);
      if (sessionExceeded(session, current)) {
        dispatch({ type: "autoEnd", now: current });
      }
    };
    const delay = Math.max(0, (session.startedAt || 0) + MAX_SESSION_MS - Date.now());
    const timeout = window.setTimeout(tick, delay);
    const poll = window.setInterval(tick, 15000);
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(poll);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [session]);

  useEffect(() => {
    if (session.phase !== "exercising" && session.phase !== "resting") return undefined;
    if (!navigator.wakeLock?.request) return undefined;
    let released = false;
    let sentinel = null;
    const request = () => {
      navigator.wakeLock
        .request("screen")
        .then((lock) => {
          if (released) {
            lock.release().catch(() => {});
            return;
          }
          sentinel = lock;
        })
        .catch(() => {});
    };
    request();
    const onVisible = () => {
      if (document.visibilityState === "visible") request();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      released = true;
      document.removeEventListener("visibilitychange", onVisible);
      sentinel?.release?.().catch(() => {});
    };
  }, [session.phase]);

  function dispatchSession(action) {
    const current = Date.now();
    setNow(current);
    dispatch({ now: current, ...action });
  }

  useEffect(() => {
    if (!leaveTo) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setLeaveTo(null);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [leaveTo]);

  function discard() {
    clearDraft(session);
    navigate("/workoutlog");
  }

  async function save() {
    if (savingLock.current || !currentUser || !hasLoggedWork(session)) return;
    savingLock.current = true;
    setSaving(true);
    setSaveError(null);
    try {
      const { streakWarning } = await saveLiveSession(currentUser.uid, session);
      navigate("/workoutlog", {
        state: {
          ...(streakWarning ? { streakWarning } : {}),
          ...(session.autoEnded ? { autoEnded: true } : {}),
        },
      });
    } catch (error) {
      reportError(error, { where: "saveWorkoutLog" });
      savingLock.current = false;
      setSaveError("Couldn't save that workout. Your session is still here.");
      setSaving(false);
    }
  }

  const autoSaved = useRef(false);
  useEffect(() => {
    if (!session.autoEnded || autoSaved.current || !currentUser) return;
    autoSaved.current = true;
    if (!hasLoggedWork(session)) {
      clearDraft(session);
      return;
    }
    save();
    // save closes over the capped session from this render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.autoEnded, currentUser]);

  const showExit =
    Boolean(currentUser) && (session.phase !== "planning" || confirmDiscard);

  return (
    <>
      <main
        className={
          session.phase === "exercising" || session.phase === "resting"
            ? "ls-page ls-page--focus"
            : "ls-page"
        }
      >
        {showExit && (
          <button type="button" className="ls-back ls-exit" onClick={() => setLeaveTo("/dashboard")}>
            dashboard
          </button>
        )}
        {!currentUser ? (
          <div className="ls-live ls-live--quiet">
            <h1 className="ls-display">live workout</h1>
            <p className="ls-empty">Sign in to plan and save a workout.</p>
            <div className="ls-actions">
              <Link to="/login" className="ls-primary">
                sign in
              </Link>
            </div>
          </div>
        ) : session.phase === "planning" ? (
          <>
            {confirmDiscard ? (
              <div className="ls-live ls-live--quiet">
                <h1 className="ls-display">discard session?</h1>
                <p className="ls-empty">This plan will be removed from this device.</p>
                <div className="ls-actions">
                  <button type="button" className="ls-primary" onClick={discard}>
                    discard
                  </button>
                  <button type="button" className="ls-ghost" onClick={() => setConfirmDiscard(false)}>
                    keep planning
                  </button>
                </div>
              </div>
            ) : (
              <>
                {saveError && <p className="ls-error">{saveError}</p>}
                <SessionPlan
                  session={session}
                  dispatch={dispatchSession}
                  onBack={() => setLeaveTo("/workoutlog")}
                  onDiscard={() => setConfirmDiscard(true)}
                />
              </>
            )}
          </>
        ) : (
          <SessionLive
            key={`${session.phase}-${session.cursor?.exerciseIndex ?? "x"}-${session.cursor?.setIndex ?? "x"}`}
            session={session}
            dispatch={dispatchSession}
            now={now}
            onSave={save}
            saving={saving}
            saveError={saveError}
            onDiscard={discard}
          />
        )}
        {leaveTo && (
          <div className="ls-sheet" role="dialog" aria-modal="true" aria-labelledby="ls-leave-title">
            <div className="ls-sheet-card">
              <h1 id="ls-leave-title" className="ls-display">
                leave workout?
              </h1>
              <p>This workout stays on this device. You can come back to it from the workout log.</p>
              <div className="ls-actions">
                <button type="button" className="ls-primary" onClick={() => navigate(leaveTo)}>
                  {leaveTo === "/workoutlog" ? "back" : "go to dashboard"}
                </button>
                <button type="button" className="ls-ghost" autoFocus onClick={() => setLeaveTo(null)}>
                  stay
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
