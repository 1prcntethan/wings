import { doc, runTransaction } from "firebase/firestore";

// The profile may already be gone when Auth deletion is retried after reload.
export async function markAccountDeleting(db, uid) {
  const profile = doc(db, "users", uid);
  const marker = doc(db, "deletions", uid);
  await runTransaction(db, async (tx) => {
    const user = await tx.get(profile);
    tx.set(marker, { deleting: true });
    if (user.exists() && !user.data().deleting) {
      tx.update(profile, { deleting: true });
    }
  });
}

// A removed member can read their own membership, but no longer the roster.
export async function clearStalePointer(db, uid, squadId) {
  return runTransaction(db, async (tx) => {
    const pointer = doc(db, "users", uid, "private", "squad");
    const current = await tx.get(pointer);
    if (!current.exists()) return true;
    if (current.data().squadId !== squadId) throw new Error("Squad changed during deletion");
    const member = await tx.get(doc(db, "squads", squadId, "members", uid));
    if (member.exists()) return false;
    tx.delete(pointer);
    return true;
  });
}
