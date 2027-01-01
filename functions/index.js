import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { onUserDeleted } from "firebase-functions/v2/identity";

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
