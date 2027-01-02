import { clearStalePointer } from "./deletion.js";
import { squadMessage } from "../utilites/squadnavigation.js";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { connectFunctionsEmulator, getFunctions, httpsCallable } from "firebase/functions";
import { app, db } from "./firebase";
import { formatDate, getFitnessDateObject, getUserDoc } from "./firestore.js";
import { reportError } from "./sentry.js";
import { storedAvatarId } from "../utilites/avatars.js";
import {
  SQUAD_MAX_MEMBERS,
  SQUAD_NAME_RULE,
  buildMemberSummary,
  fitnessKeyFromInstant,
  generateInviteCode,
  isInviteCode,
  normalizeInviteCode,
  normalizeSquadName,
  pickSuccessor,
  squadNameError,
  summaryNeedsSync,
  summaryWindow,
} from "../utilites/squadstats.js";

const LOG_LIMIT = 80;

export const PENDING_SQUAD_CODE = "wings-pending-squad-code";

export function readPendingSquadCode() {
  try {
    return localStorage.getItem(PENDING_SQUAD_CODE) || "";
  } catch {
    return "";
  }
}

export function writePendingSquadCode(code) {
  try {
    if (code) localStorage.setItem(PENDING_SQUAD_CODE, code);
    else localStorage.removeItem(PENDING_SQUAD_CODE);
  } catch {
    // Private browsing can block storage. A signed-in join still works from the link.
  }
}

export function squadErrorMessage(error) {
  return squadMessage(error, SQUAD_COPY);
}

export const SQUAD_COPY = {
  name: SQUAD_NAME_RULE,
  username: "Pick a username first. Your squad sees that name.",
  already: "Leave your current squad first.",
  here: "You're already in this squad.",
  full: "That squad is full.",
  code: "That code doesn't match a squad.",
  inactive: "This invite is no longer active.",
  deleted: "That squad was deleted.",
  ownerLeave: "Transfer ownership or delete the squad before you leave.",
  owner: "Only the owner can do that.",
  missing: "Couldn't find that squad.",
  save: "That didn't save. Try again.",
};

function squadError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function pointerRef(uid) {
  return doc(db, "users", uid, "private", "squad");
}

function squadRef(squadId) {
  return doc(db, "squads", squadId);
}

function memberRef(squadId, uid) {
  return doc(db, "squads", squadId, "members", uid);
}

function inviteRef(code) {
  return doc(db, "squadInvites", code);
}

let pointerCache = null;
const dirtySummaries = new Set();
const summaryTimers = new Map();

function rememberPointer(uid, data) {
  pointerCache = { uid, data };
}

export function clearPointerCache(uid) {
  if (!uid || pointerCache?.uid === uid) pointerCache = null;
}

async function readPointer(uid, { fresh = false } = {}) {
  if (!fresh && pointerCache?.uid === uid) return pointerCache.data;
  const snap = await getDoc(pointerRef(uid));
  const data = snap.exists() ? { ...snap.data() } : null;
  rememberPointer(uid, data);
  return data;
}

function requireName(value) {
  const name = normalizeSquadName(value);
  const problem = squadNameError(name);
  if (problem) throw squadError("squad/name", problem);
  return name;
}

async function requireProfile(uid) {
  const user = await getUserDoc(uid);
  const username = typeof user?.username === "string" ? user.username : "";
  if (!username) throw squadError("squad/username", SQUAD_COPY.username);
  return { user, username };
}

async function recentLogs(uid, todayKey) {
  const { startDay } = summaryWindow(todayKey);
  const logsRef = collection(db, "users", uid, "workoutLogs");
  const snap = await getDocs(query(
    logsRef,
    where("date", ">=", startDay),
    where("date", "<=", todayKey),
    limit(LOG_LIMIT),
  ));
  return snap.docs.map((entry) => entry.data());
}

function summaryFor(username, role, user, logs, todayKey) {
  return buildMemberSummary({ username, role, user, logs, todayKey });
}

function memberCreate(uid, role, ownerUid, summary, inviteCode) {
  const body = {
    uid,
    username: summary.username,
    avatarId: summary.avatarId || "",
    role,
    ownerUid,
    joinedAt: serverTimestamp(),
    streak: summary.streak,
    rp: summary.rp,
    totalRP: summary.totalRP,
    rank: summary.rank,
    stats: summary.stats,
    skillsMastered: summary.skillsMastered,
    skillsUnlocked: summary.skillsUnlocked,
    syncedAt: serverTimestamp(),
  };
  if (inviteCode) body.inviteCode = inviteCode;
  return body;
}

let functionsClient = null;
let functionsEmulatorConnected = false;

function squadFunctions() {
  if (!app) throw squadError("squad/save", SQUAD_COPY.save);
  if (!functionsClient) functionsClient = getFunctions(app);
  const viteEnv = import.meta.env || {};
  const nodeEnv = globalThis["process"]?.env;
  const useEmulators = viteEnv.VITE_USE_EMULATORS === "true" || nodeEnv?.VITE_USE_EMULATORS === "true";
  if (useEmulators && !functionsEmulatorConnected) {
    connectFunctionsEmulator(functionsClient, "127.0.0.1", 5001);
    functionsEmulatorConnected = true;
  }
  return functionsClient;
}

async function callSquadFunction(name, data) {
  const callable = httpsCallable(squadFunctions(), name);
  const result = await callable(data);
  return result.data;
}

function asData(snap) {
  return snap.exists() ? snap.data() : null;
}

async function unusedCode() {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const code = generateInviteCode();
    const snap = await getDoc(inviteRef(code));
    if (!snap.exists()) return code;
  }
  throw squadError("squad/save", SQUAD_COPY.save);
}

export async function createSquad(uid, rawName) {
  const name = requireName(rawName);
  const { user, username } = await requireProfile(uid);
  if (await readPointer(uid, { fresh: true })) {
    throw squadError("squad/already", SQUAD_COPY.already);
  }
  const todayKey = formatDate(getFitnessDateObject());
  const logs = await recentLogs(uid, todayKey);
  const summary = summaryFor(username, "owner", user, logs, todayKey);
  const code = await unusedCode();
  const created = doc(collection(db, "squads"));

  await runTransaction(db, async (transaction) => {
    const pointer = await transaction.get(pointerRef(uid));
    if (pointer.exists()) throw squadError("squad/already", SQUAD_COPY.already);
    const invite = await transaction.get(inviteRef(code));
    if (invite.exists()) throw squadError("squad/save", SQUAD_COPY.save);
    transaction.set(created, {
      name,
      ownerUid: uid,
      memberCount: 1,
      maxMembers: SQUAD_MAX_MEMBERS,
      inviteCode: code,
      deleted: false,
      memberUids: { [uid]: true },
      removedUid: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    transaction.set(memberRef(created.id, uid), memberCreate(uid, "owner", uid, summary));
    transaction.set(pointerRef(uid), {
      squadId: created.id,
      role: "owner",
      joinedAt: serverTimestamp(),
    });
    transaction.set(inviteRef(code), {
      squadId: created.id,
      squadName: name,
      createdBy: uid,
      ownerUid: uid,
      createdAt: serverTimestamp(),
      active: true,
    });
  });

  rememberPointer(uid, { squadId: created.id, role: "owner" });
  dirtySummaries.delete(uid);
  return { squadId: created.id, inviteCode: code };
}

export async function getSquadPreview(code) {
  const normalized = normalizeInviteCode(code);
  if (!isInviteCode(normalized)) return null;
  try {
    const preview = await callSquadFunction("previewSquadInvite", { code: normalized });
    if (!preview?.squadId || !preview?.ownerUid) return null;
    return preview;
  } catch (error) {
    const codeName = String(error?.code || "");
    if (codeName.includes("not-found") || codeName.includes("invalid-argument")) return null;
    throw error;
  }
}

export async function getInvite(rawCode) {
  const code = normalizeInviteCode(rawCode);
  if (!isInviteCode(code)) return null;
  const snap = await getDoc(inviteRef(code));
  if (!snap.exists()) return null;
  return { code, ...snap.data() };
}

export async function joinSquad(uid, rawCode) {
  const code = normalizeInviteCode(rawCode);
  if (!isInviteCode(code)) throw squadError("squad/code", SQUAD_COPY.code);
  const invite = await getInvite(code);
  if (!invite) throw squadError("squad/code", SQUAD_COPY.code);
  if (invite.active !== true) throw squadError("squad/inactive", SQUAD_COPY.inactive);

  const preview = await getSquadPreview(code);
  if (!preview || preview.squadId !== invite.squadId) {
    throw squadError("squad/deleted", SQUAD_COPY.deleted);
  }
  let pointer = await readPointer(uid, { fresh: true });
  if (pointer?.squadId) {
    let stillThere = true;
    try {
      const mine = await getDoc(memberRef(pointer.squadId, uid));
      stillThere = mine.exists();
    } catch (error) {
      if (error?.code !== "permission-denied") throw error;
      stillThere = false;
    }
    if (!stillThere) {
      await deleteDoc(pointerRef(uid)).catch(() => {});
      rememberPointer(uid, null);
      pointer = null;
    }
  }
  if (pointer?.squadId === invite.squadId) throw squadError("squad/here", SQUAD_COPY.here);
  if (pointer?.squadId) throw squadError("squad/already", SQUAD_COPY.already);
  if ((preview.memberCount || 0) >= (preview.maxMembers || SQUAD_MAX_MEMBERS)) {
    throw squadError("squad/full", SQUAD_COPY.full);
  }

  const { user, username } = await requireProfile(uid);
  const todayKey = formatDate(getFitnessDateObject());
  const logs = await recentLogs(uid, todayKey);
  const summary = summaryFor(username, "member", user, logs, todayKey);

  await runTransaction(db, async (transaction) => {
    const liveInvite = await transaction.get(inviteRef(code));
    const livePointer = await transaction.get(pointerRef(uid));
    const inviteData = asData(liveInvite);
    if (!inviteData || inviteData.active !== true || inviteData.squadId !== invite.squadId) {
      throw squadError("squad/inactive", SQUAD_COPY.inactive);
    }
    if (livePointer.exists()) throw squadError("squad/already", SQUAD_COPY.already);
    transaction.set(
      memberRef(invite.squadId, uid),
      memberCreate(uid, "member", preview.ownerUid, summary, code),
    );
    transaction.set(pointerRef(uid), {
      squadId: invite.squadId,
      role: "member",
      joinedAt: serverTimestamp(),
    });
    transaction.update(squadRef(invite.squadId), {
      memberCount: increment(1),
      [`memberUids.${uid}`]: true,
      updatedAt: serverTimestamp(),
    });
  });

  rememberPointer(uid, { squadId: invite.squadId, role: "member" });
  dirtySummaries.delete(uid);
  return { squadId: invite.squadId };
}

async function loadSquadDocs(squadId) {
  const [squadSnap, membersSnap] = await Promise.all([
    getDoc(squadRef(squadId)),
    getDocs(collection(db, "squads", squadId, "members")),
  ]);
  return {
    squad: asData(squadSnap),
    members: membersSnap.docs.map((entry) => ({ id: entry.id, ...entry.data() })),
  };
}

export async function loadOwnSquad(uid) {
  const pointer = await readPointer(uid, { fresh: true });
  if (!pointer?.squadId) return null;
  try {
    const loaded = await loadSquadDocs(pointer.squadId);
    const mine = loaded.members.find((member) => member.id === uid);
    if (!loaded.squad || loaded.squad.deleted === true || !mine) {
      await deleteDoc(pointerRef(uid)).catch(() => {});
      rememberPointer(uid, null);
      return null;
    }
    const role = loaded.squad.ownerUid === uid ? "owner" : "member";
    if (pointer.role !== role) {
      await updateDoc(pointerRef(uid), { role }).catch(() => {});
    }
    rememberPointer(uid, { ...pointer, role, squadId: pointer.squadId });
    if (role === "owner" && loaded.squad.inviteCode) {
      const inviteSnap = await getDoc(inviteRef(loaded.squad.inviteCode)).catch(() => null);
      if (inviteSnap?.exists() && inviteSnap.data()?.ownerUid !== uid) {
        await updateDoc(inviteRef(loaded.squad.inviteCode), { ownerUid: uid }).catch(() => {});
      }
    }
    return { pointer: { ...pointer, role }, ...loaded };
  } catch (error) {
    if (error?.code === "permission-denied") {
      await deleteDoc(pointerRef(uid)).catch(() => {});
      rememberPointer(uid, null);
      return null;
    }
    throw error;
  }
}

function withoutUid(memberUids, uid) {
  const next = { ...(memberUids || {}) };
  delete next[uid];
  return next;
}

export async function leaveSquad(uid) {
  const pointer = await readPointer(uid, { fresh: true });
  if (!pointer?.squadId) return;
  const squadSnap = await getDoc(squadRef(pointer.squadId));
  const squad = asData(squadSnap);
  if (!squad || squad.deleted === true) {
    await deleteDoc(pointerRef(uid)).catch(() => {});
    rememberPointer(uid, null);
    return;
  }
  if (squad.ownerUid === uid) throw squadError("squad/owner-leave", SQUAD_COPY.ownerLeave);

  await runTransaction(db, async (transaction) => {
    const live = await transaction.get(squadRef(pointer.squadId));
    const data = asData(live);
    if (!data || data.deleted === true) return;
    if (data.ownerUid === uid) throw squadError("squad/owner-leave", SQUAD_COPY.ownerLeave);
    transaction.update(squadRef(pointer.squadId), {
      memberCount: Math.max(0, (data.memberCount || 1) - 1),
      memberUids: withoutUid(data.memberUids, uid),
      removedUid: uid,
      updatedAt: serverTimestamp(),
    });
    transaction.delete(memberRef(pointer.squadId, uid));
  });
  await deleteDoc(pointerRef(uid));
  rememberPointer(uid, null);
}

export async function removeMember(ownerUid, memberUid) {
  if (!memberUid || memberUid === ownerUid) {
    throw squadError("squad/owner", SQUAD_COPY.owner);
  }
  const pointer = await readPointer(ownerUid, { fresh: true });
  if (!pointer?.squadId) throw squadError("squad/missing", SQUAD_COPY.missing);
  const squadId = pointer.squadId;

  await runTransaction(db, async (transaction) => {
    const live = await transaction.get(squadRef(squadId));
    const data = asData(live);
    if (!data || data.deleted === true) throw squadError("squad/deleted", SQUAD_COPY.deleted);
    if (data.ownerUid !== ownerUid) throw squadError("squad/owner", SQUAD_COPY.owner);
    if (!data.memberUids?.[memberUid]) throw squadError("squad/missing", SQUAD_COPY.missing);
    transaction.update(squadRef(squadId), {
      memberCount: Math.max(0, (data.memberCount || 1) - 1),
      memberUids: withoutUid(data.memberUids, memberUid),
      removedUid: memberUid,
      updatedAt: serverTimestamp(),
    });
    transaction.delete(memberRef(squadId, memberUid));
  });
}

export async function transferOwnership(ownerUid, nextUid) {
  if (!nextUid || nextUid === ownerUid) throw squadError("squad/owner", SQUAD_COPY.owner);
  const pointer = await readPointer(ownerUid, { fresh: true });
  if (!pointer?.squadId) throw squadError("squad/missing", SQUAD_COPY.missing);
  const squadId = pointer.squadId;

  await runTransaction(db, async (transaction) => {
    const live = await transaction.get(squadRef(squadId));
    const data = asData(live);
    if (!data || data.deleted === true) throw squadError("squad/deleted", SQUAD_COPY.deleted);
    if (data.ownerUid !== ownerUid) throw squadError("squad/owner", SQUAD_COPY.owner);
    if (!data.memberUids?.[nextUid]) throw squadError("squad/missing", SQUAD_COPY.missing);
    transaction.update(squadRef(squadId), {
      ownerUid: nextUid,
      updatedAt: serverTimestamp(),
    });
    Object.keys(data.memberUids || {}).forEach((id) => {
      const patch = { ownerUid: nextUid };
      if (id === ownerUid) patch.role = "member";
      else if (id === nextUid) patch.role = "owner";
      transaction.update(memberRef(squadId, id), patch);
    });
    transaction.update(pointerRef(ownerUid), { role: "member" });
    if (data.inviteCode) {
      transaction.update(inviteRef(data.inviteCode), { ownerUid: nextUid });
    }
  });
  rememberPointer(ownerUid, { ...pointer, role: "member" });
}

export async function renameSquad(ownerUid, rawName) {
  const name = requireName(rawName);
  const pointer = await readPointer(ownerUid, { fresh: true });
  if (!pointer?.squadId) throw squadError("squad/missing", SQUAD_COPY.missing);
  const squadId = pointer.squadId;

  await runTransaction(db, async (transaction) => {
    const live = await transaction.get(squadRef(squadId));
    const data = asData(live);
    if (!data || data.deleted === true) throw squadError("squad/deleted", SQUAD_COPY.deleted);
    if (data.ownerUid !== ownerUid) throw squadError("squad/owner", SQUAD_COPY.owner);
    transaction.update(squadRef(squadId), {
      name,
      updatedAt: serverTimestamp(),
    });
    if (data.inviteCode) {
      transaction.update(inviteRef(data.inviteCode), { squadName: name });
    }
  });
}

export async function resetInvite(ownerUid) {
  const pointer = await readPointer(ownerUid, { fresh: true });
  if (!pointer?.squadId) throw squadError("squad/missing", SQUAD_COPY.missing);
  const squadId = pointer.squadId;
  const code = await unusedCode();

  await runTransaction(db, async (transaction) => {
    const live = await transaction.get(squadRef(squadId));
    const data = asData(live);
    if (!data || data.deleted === true) throw squadError("squad/deleted", SQUAD_COPY.deleted);
    if (data.ownerUid !== ownerUid) throw squadError("squad/owner", SQUAD_COPY.owner);
    const taken = await transaction.get(inviteRef(code));
    if (taken.exists()) throw squadError("squad/save", SQUAD_COPY.save);
    transaction.update(squadRef(squadId), {
      inviteCode: code,
      updatedAt: serverTimestamp(),
    });
    transaction.set(inviteRef(code), {
      squadId,
      squadName: data.name,
      createdBy: ownerUid,
      ownerUid,
      createdAt: serverTimestamp(),
      active: true,
    });
    if (data.inviteCode) transaction.delete(inviteRef(data.inviteCode));
  });
  return code;
}

export async function deleteSquad(ownerUid) {
  const pointer = await readPointer(ownerUid, { fresh: true });
  if (!pointer?.squadId) return;
  const squadId = pointer.squadId;
  const loaded = await loadSquadDocs(squadId);
  if (!loaded.squad || loaded.squad.deleted === true) {
    await deleteDoc(pointerRef(ownerUid)).catch(() => {});
    rememberPointer(ownerUid, null);
    return;
  }
  if (loaded.squad.ownerUid !== ownerUid) throw squadError("squad/owner", SQUAD_COPY.owner);

  const others = loaded.members.filter((member) => member.id !== ownerUid);
  for (const member of others) {
    await removeMember(ownerUid, member.id);
  }

  await runTransaction(db, async (transaction) => {
    const live = await transaction.get(squadRef(squadId));
    const data = asData(live);
    if (!data || data.deleted === true) return;
    if (data.ownerUid !== ownerUid) throw squadError("squad/owner", SQUAD_COPY.owner);
    if ((data.memberCount || 0) !== 1 || !data.memberUids?.[ownerUid]) {
      throw squadError("squad/save", SQUAD_COPY.save);
    }
    transaction.update(squadRef(squadId), {
      deleted: true,
      memberCount: 0,
      memberUids: {},
      removedUid: ownerUid,
      updatedAt: serverTimestamp(),
    });
    transaction.delete(memberRef(squadId, ownerUid));
    if (data.inviteCode) transaction.delete(inviteRef(data.inviteCode));
  });
  await deleteDoc(pointerRef(ownerUid));
  rememberPointer(ownerUid, null);
}

export async function detachUserFromSquad(uid) {
  const pointer = await readPointer(uid, { fresh: true });
  if (!pointer?.squadId) return;
  if (await clearStalePointer(db, uid, pointer.squadId)) {
    rememberPointer(uid, null);
    return;
  }
  const loaded = await loadSquadDocs(pointer.squadId);
  if (!loaded.squad || loaded.squad.deleted === true) {
    await deleteDoc(pointerRef(uid)).catch(() => {});
    rememberPointer(uid, null);
    return;
  }
  if (loaded.squad.ownerUid !== uid) {
    await leaveSquad(uid);
    return;
  }
  const next = pickSuccessor(loaded.members, uid);
  if (!next) {
    await deleteSquad(uid);
    return;
  }
  await transferOwnership(uid, next.uid || next.id);
  await leaveSquad(uid);
}

export async function syncSquadSummary(uid, { force = false } = {}) {
  const pointer = await readPointer(uid);
  if (!pointer?.squadId) return { synced: false, reason: "none" };
  const mineRef = memberRef(pointer.squadId, uid);
  const mineSnap = await getDoc(mineRef);
  if (!mineSnap.exists()) {
    await deleteDoc(pointerRef(uid)).catch(() => {});
    rememberPointer(uid, null);
    return { synced: false, reason: "stale" };
  }
  const todayKey = formatDate(getFitnessDateObject());
  const stored = mineSnap.data();
  const syncedAt = typeof stored.syncedAt?.toDate === "function" ? stored.syncedAt.toDate() : null;
  const view = {
    ...stored,
    syncedKey: syncedAt ? fitnessKeyFromInstant(syncedAt) : "",
  };
  if (!force && !summaryNeedsSync(view, todayKey, dirtySummaries.has(uid))) {
    return { synced: false, reason: "fresh" };
  }
  try {
    const result = await callSquadFunction("syncSquadSummary", { todayKey });
    dirtySummaries.delete(uid);
    return result?.synced ? { synced: true } : { synced: false, reason: result?.reason || "none" };
  } catch (error) {
    reportError(error, { where: "squad-summary" });
    throw error;
  }
}

export async function syncMemberAvatar(uid, avatarId) {
  const next = storedAvatarId(avatarId);
  if (next == null) return { synced: false, reason: "avatar" };
  const pointer = await readPointer(uid, { fresh: true });
  if (!pointer?.squadId) return { synced: false, reason: "none" };
  const mineRef = memberRef(pointer.squadId, uid);
  const mineSnap = await getDoc(mineRef);
  if (!mineSnap.exists()) return { synced: false, reason: "stale" };
  await updateDoc(mineRef, {
    avatarId: next,
    syncedAt: serverTimestamp(),
  });
  return { synced: true };
}

export function scheduleSquadSummarySync(uid) {
  if (!uid) return;
  dirtySummaries.add(uid);
  const waiting = summaryTimers.get(uid);
  if (waiting) clearTimeout(waiting);
  summaryTimers.set(uid, setTimeout(() => {
    summaryTimers.delete(uid);
    syncSquadSummary(uid).catch((error) => {
      reportError(error, { where: "squad-summary" });
    });
  }, 400));
}
