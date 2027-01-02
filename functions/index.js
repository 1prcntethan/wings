import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { HttpsError, onCall } from "firebase-functions/v2/https";
import { onUserDeleted } from "firebase-functions/v2/identity";
import { buildMemberSummary, isDayKey, summaryStartDay } from "./summary.js";

initializeApp();

const PAGE = 400;

function joinedMillis(member) {
  const joinedAt = member.data().joinedAt;
  if (typeof joinedAt?.toMillis === "function") return joinedAt.toMillis();
  return 0;
}

function successorOf(docs, uid) {
  return docs
    .filter((entry) => entry.id !== uid)
    .sort((a, b) => {
      const gap = joinedMillis(a) - joinedMillis(b);
      if (gap !== 0) return gap;
      return a.id < b.id ? -1 : 1;
    })[0] || null;
}

async function membershipDocs(db, uid) {
  try {
    const snap = await db.collectionGroup("members").where("uid", "==", uid).get();
    return snap.docs;
  } catch {
    const pointer = await db.collection("users").doc(uid).collection("private").doc("squad").get();
    const squadId = pointer.data()?.squadId;
    if (!pointer.exists || typeof squadId !== "string") return [];
    const member = await db.collection("squads").doc(squadId).collection("members").doc(uid).get();
    return member.exists ? [member] : [];
  }
}

async function detachMember(db, memberDoc) {
  const uid = memberDoc.id;
  const squadRef = memberDoc.ref.parent.parent;
  if (!squadRef) {
    await memberDoc.ref.delete();
    return;
  }

  await db.runTransaction(async (tx) => {
    const squadSnap = await tx.get(squadRef);
    const roster = await tx.get(squadRef.collection("members"));
    const pointer = db.collection("users").doc(uid).collection("private").doc("squad");
    if (!squadSnap.exists) {
      tx.delete(memberDoc.ref);
      tx.delete(pointer);
      return;
    }

    const squad = squadSnap.data();
    const memberUids = { ...(squad.memberUids || {}) };
    delete memberUids[uid];
    const others = roster.docs.filter((entry) => entry.id !== uid);
    const next = successorOf(others, uid);
    const nextPointer = next
      ? db.collection("users").doc(next.id).collection("private").doc("squad")
      : null;
    const nextPointerSnap = nextPointer ? await tx.get(nextPointer) : null;

    if (squad.ownerUid === uid && !next) {
      tx.update(squadRef, {
        deleted: true,
        memberCount: 0,
        memberUids: {},
        removedUid: uid,
        updatedAt: FieldValue.serverTimestamp(),
      });
      if (squad.inviteCode) tx.delete(db.collection("squadInvites").doc(squad.inviteCode));
      tx.delete(memberDoc.ref);
      tx.delete(pointer);
      return;
    }

    if (squad.ownerUid === uid && next) {
      tx.update(squadRef, {
        ownerUid: next.id,
        memberCount: others.length,
        memberUids,
        removedUid: uid,
        updatedAt: FieldValue.serverTimestamp(),
      });
      others.forEach((entry) => {
        const patch = { ownerUid: next.id };
        if (entry.id === next.id) patch.role = "owner";
        tx.update(entry.ref, patch);
      });
      if (nextPointerSnap?.exists && nextPointerSnap.data()?.squadId === squadRef.id) {
        tx.update(nextPointer, { role: "owner" });
      }
      tx.delete(memberDoc.ref);
      tx.delete(pointer);
      return;
    }

    tx.update(squadRef, {
      memberCount: others.length,
      memberUids,
      removedUid: uid,
      updatedAt: FieldValue.serverTimestamp(),
    });
    tx.delete(memberDoc.ref);
    tx.delete(pointer);
  });
}

async function detachDeletedUser(db, uid) {
  const memberships = await membershipDocs(db, uid);
  for (const memberDoc of memberships) {
    await detachMember(db, memberDoc);
  }
  await db.collection("users").doc(uid).collection("private").doc("squad").delete();
}

export const cleanupDeletedUser = onUserDeleted(async (event) => {
  const uid = event.data?.uid;
  if (!uid) return;

  const db = getFirestore();
  await detachDeletedUser(db, uid);

  const logs = db.collection("users").doc(uid).collection("workoutLogs");
  for (;;) {
    const snap = await logs.limit(PAGE).get();
    if (snap.empty) break;
    const batch = db.batch();
    snap.docs.forEach((entry) => batch.delete(entry.ref));
    await batch.commit();
    if (snap.size < PAGE) break;
  }

  const names = await db.collection("usernames").where("uid", "==", uid).get();
  const batch = db.batch();
  names.docs.forEach((entry) => batch.delete(entry.ref));
  batch.delete(db.collection("users").doc(uid));
  await batch.commit();
});

const LOG_LIMIT = 80;

function plausibleTodayKey(todayKey) {
  if (!isDayKey(todayKey)) return false;
  const parsed = Date.parse(`${todayKey}T00:00:00Z`);
  if (Number.isNaN(parsed)) return false;
  const delta = parsed - Date.now();
  return delta >= -50 * 60 * 60 * 1000 && delta <= 36 * 60 * 60 * 1000;
}

async function recentLogs(db, uid, todayKey) {
  const startDay = summaryStartDay(todayKey);
  const snap = await db.collection("users").doc(uid).collection("workoutLogs")
    .where("date", ">=", startDay)
    .where("date", "<=", todayKey)
    .limit(LOG_LIMIT)
    .get();
  return snap.docs.map((entry) => entry.data());
}

async function writeMemberSummary(db, uid, todayKey) {
  const pointer = await db.collection("users").doc(uid).collection("private").doc("squad").get();
  const squadId = pointer.data()?.squadId;
  if (!pointer.exists || typeof squadId !== "string" || !squadId) {
    return { synced: false, reason: "none" };
  }
  const memberRef = db.collection("squads").doc(squadId).collection("members").doc(uid);
  const member = await memberRef.get();
  if (!member.exists) return { synced: false, reason: "stale" };

  const userSnap = await db.collection("users").doc(uid).get();
  const user = userSnap.data() || {};
  const username = typeof user.username === "string" ? user.username : "";
  if (!username) return { synced: false, reason: "username" };

  const logs = await recentLogs(db, uid, todayKey);
  const summary = buildMemberSummary({ username, user, logs, todayKey });
  await memberRef.update({
    username: summary.username,
    avatarId: summary.avatarId || "",
    streak: summary.streak,
    rp: summary.rp,
    totalRP: summary.totalRP,
    rank: summary.rank,
    stats: summary.stats,
    skillsMastered: summary.skillsMastered,
    skillsUnlocked: summary.skillsUnlocked,
    syncedAt: FieldValue.serverTimestamp(),
  });
  return { synced: true };
}

// One read of the user, one pointer read, one member read, one log query,
// and one member write. Called when a squad screen needs a fresh summary.
export const syncSquadSummary = onCall(async (request) => {
  const uid = request.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in to sync squad stats.");
  const todayKey = request.data?.todayKey;
  if (!plausibleTodayKey(todayKey)) {
    throw new HttpsError("invalid-argument", "That day is not valid.");
  }
  return writeMemberSummary(getFirestore(), uid, todayKey);
});

function inviteCodeOk(code) {
  return typeof code === "string" && /^[a-z0-9]{8}$/.test(code);
}

// Join preview cannot read the squad anymore. This returns only the
// public invite details, and only while that invite is the squad's current one.
export const previewSquadInvite = onCall(async (request) => {
  if (!request.auth?.uid) throw new HttpsError("unauthenticated", "Sign in to open that invite.");
  const code = typeof request.data?.code === "string" ? request.data.code.trim().toLowerCase() : "";
  if (!inviteCodeOk(code)) throw new HttpsError("invalid-argument", "That code doesn't match a squad.");
  const db = getFirestore();
  const invite = await db.collection("squadInvites").doc(code).get();
  const inviteData = invite.data() || {};
  if (!invite.exists || inviteData.active !== true || typeof inviteData.squadId !== "string") {
    throw new HttpsError("not-found", "This invite is no longer active.");
  }
  const squad = await db.collection("squads").doc(inviteData.squadId).get();
  const squadData = squad.data() || {};
  if (!squad.exists || squadData.deleted === true || squadData.inviteCode !== code) {
    throw new HttpsError("not-found", "That squad was deleted.");
  }
  return {
    squadId: inviteData.squadId,
    squadName: typeof squadData.name === "string" ? squadData.name : inviteData.squadName,
    ownerUid: squadData.ownerUid,
    memberCount: Number(squadData.memberCount) || 0,
    maxMembers: Number(squadData.maxMembers) || 10,
  };
});

// Corrects a client-written join or create summary from the member's own data.
export const refreshSquadMemberSummary = onDocumentCreated(
  "squads/{squadId}/members/{uid}",
  async (event) => {
    const uid = event.params.uid;
    const created = event.data?.data() || {};
    const syncedAt = created.syncedAt;
    const instant = typeof syncedAt?.toDate === "function" ? syncedAt.toDate() : new Date();
    const local = new Date(instant.getTime());
    if (local.getHours() < 4) local.setDate(local.getDate() - 1);
    const todayKey = [
      local.getFullYear(),
      String(local.getMonth() + 1).padStart(2, "0"),
      String(local.getDate()).padStart(2, "0"),
    ].join("-");
    await writeMemberSummary(getFirestore(), uid, todayKey);
  },
);
