import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../config/auth-context.jsx";
import { reportError } from "../config/sentry.js";
import {
  SESSION_NOTICE_MS,
  claimExpiredDraft,
  finishClaim,
  hasLoggedWork,
  sessionToLog,
} from "../utilites/livesession.js";

export function ExpiredSessionSaver() {
  const { currentUser } = useAuth();
  const location = useLocation();
  const [notice, setNotice] = useState("");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!currentUser || location.pathname === "/workoutlog/session") return undefined;
    let cancelled = false;
    const claimed = claimExpiredDraft(Date.now());
    if (!claimed) return undefined;

    if (!hasLoggedWork(claimed.draft)) {
      finishClaim(null, true);
      setDismissed(false);
      setNotice("This session auto-ended at 4 hours.");
      return undefined;
    }

    import("../config/firestore.js")
      .then(async (store) => {
        const log = sessionToLog(
          claimed.draft,
          store.formatDate(store.getFitnessDateObject()),
        );
        await store.saveWorkoutLog(currentUser.uid, log);
        try {
          await store.creditWorkoutStreak(currentUser.uid, log.date);
        } catch {
          // The workout is saved. The streak can catch up on the next log.
        }
        finishClaim(claimed.raw, true);
        if (!cancelled) {
          setDismissed(false);
          setNotice("This session auto-ended at 4 hours.");
        }
      })
      .catch((error) => {
        reportError(error, { where: "auto-end" });
        finishClaim(claimed.raw, false);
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
