import { doc, limit, orderBy, query, runTransaction, serverTimestamp } from "firebase/firestore";
import { hasLoggedWork, sessionToLog } from "../utilites/livesession.js";
import { fitnessDayAt } from "../utilites/sessiondraft.js";
import { MAX_STORED_SETS, countLoggedSets, formatDay } from "../utilites/workoutstats.js";

export function latestWorkoutQuery(logs) {
  return query(logs, orderBy("date", "desc"), orderBy("loggedAt", "desc"), limit(1));
}

export function workoutRecord(payload) {
  return {
    ...payload,
    setCount: Math.min(MAX_STORED_SETS, countLoggedSets(payload.sections)),
    loggedAt: serverTimestamp(),
  };
}

// An interrupted save and two tabs finishing the same session must agree on one
// document. Never overwrite a subsequently edited workout during recovery.
export async function persistSession(db, uid, session) {
  if (!uid || uid !== session.ownerUid || !/^[a-f0-9]{32}$/.test(session.sessionId)
      || session.phase !== "summary" || !Number.isFinite(session.finishedAt)
      || !hasLoggedWork(session)) {
    throw new Error("Invalid workout session");
  }
  const date = formatDay(fitnessDayAt(session.finishedAt));
  const ref = doc(db, "users", uid, "workoutLogs", session.sessionId);
  return runTransaction(db, async (tx) => {
    const existing = await tx.get(ref);
    if (existing.exists()) return existing.data().date;
    tx.set(ref, workoutRecord(sessionToLog(session, date)));
    return date;
  });
}
