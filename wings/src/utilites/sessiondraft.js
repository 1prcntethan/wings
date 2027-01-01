import { capSession, initialSession, parseDraft, serializeDraft, sessionExceeded } from "./livesession.js";

// Legacy unscoped drafts have no provable owner. Leave them untouched.
export function draftKey(uid) {
  return `wings-live-session:${uid}`;
}

export function readDraft(uid) {
  if (!uid) return null;
  try {
    const draft = parseDraft(localStorage.getItem(draftKey(uid)));
    return draft?.ownerUid === uid && /^[a-f0-9]{32}$/.test(draft.sessionId) ? draft : null;
  } catch {
    return null;
  }
}

export function openSession(uid, route, now = Date.now()) {
  const stored = readDraft(uid);
  const fresh = uid && route?.fresh && route.ownerUid === uid && !stored;
  const state = initialSession(fresh ? route : null, stored, now);
  if (stored) return state;
  return { ...state, ownerUid: uid, sessionId: crypto.randomUUID().replaceAll("-", "") };
}

export function writeDraft(session) {
  const { ownerUid, sessionId } = session;
  if (!ownerUid) return;
  const current = readDraft(ownerUid);
  if (current && current.sessionId !== sessionId) throw new Error("Another session is open");
  localStorage.setItem(draftKey(ownerUid), serializeDraft(session));
}

export function clearDraft(session) {
  if (!session?.ownerUid) return;
  const { ownerUid, sessionId } = session;
  try {
    if (readDraft(ownerUid)?.sessionId !== sessionId) return;
    localStorage.removeItem(draftKey(ownerUid));
    window.dispatchEvent(new Event("wings-draft-cleared"));
  } catch {
    // A retained draft can be retried with the same Firestore document ID.
  }
}

export function expiredDraft(uid, now = Date.now()) {
  const draft = readDraft(uid);
  if (sessionExceeded(draft, now)) return capSession(draft);
  return draft?.autoEnded && draft.phase === "summary" ? draft : null;
}

export function fitnessDayAt(instant) {
  const day = new Date(instant);
  if (!Number.isFinite(day.getTime())) throw new Error("Invalid workout time");
  if (day.getHours() < 4) day.setDate(day.getDate() - 1);
  return day;
}
