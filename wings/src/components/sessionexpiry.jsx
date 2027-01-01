import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../config/auth-context.jsx";
import { reportError } from "../config/sentry.js";
import { SESSION_NOTICE_MS, hasLoggedWork } from "../utilites/livesession.js";
import { clearDraft, expiredDraft } from "../utilites/sessiondraft.js";

export function ExpiredSessionSaver() {
  const { currentUser } = useAuth();
  const location = useLocation();
  const [notice, setNotice] = useState("");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!currentUser || location.pathname === "/workoutlog/session") return undefined;
    let cancelled = false;
    const draft = expiredDraft(currentUser.uid);
    if (!draft) return undefined;

    if (!hasLoggedWork(draft)) {
      clearDraft(draft);
      setDismissed(false);
      setNotice("This session auto-ended at 4 hours.");
      return undefined;
    }

    import("../config/firestore.js")
      .then(async (store) => {
        const { streakWarning } = await store.saveLiveSession(currentUser.uid, draft);
        if (!cancelled) {
          setDismissed(false);
          setNotice(streakWarning || "This session auto-ended at 4 hours.");
        }
      })
      .catch((error) => {
        reportError(error, { where: "auto-end" });
        if (!cancelled) {
          setDismissed(false);
          setNotice("Workout not saved yet. Resume it in the workout log to retry.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [currentUser, location.pathname]);

  useEffect(() => {
    if (!notice || dismissed) return undefined;
    const id = window.setTimeout(() => setDismissed(true), SESSION_NOTICE_MS);
    return () => window.clearTimeout(id);
  }, [notice, dismissed]);

  if (!notice || dismissed) return null;
  return (
    <div className="wings-toast" role="status">
      <button type="button" className="wings-toast__card" onClick={() => setDismissed(true)}>
        {notice}
      </button>
    </div>
  );
}
