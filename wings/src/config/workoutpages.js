import { getDocs, limit, orderBy, query, startAfter, where } from "firebase/firestore";

const PAGE_SIZE = 20;

export async function workoutPage(logs, start, end, cursor = null) {
  const constraints = start
    ? [where("date", ">=", start), where("date", "<=", end), orderBy("date", "desc")]
    : [where("date", "<", end), orderBy("date", "desc"), orderBy("loggedAt", "desc")];
  // A document cursor distinguishes workouts even when their dates match.
  if (cursor) constraints.push(startAfter(cursor));
  const snap = await getDocs(query(logs, ...constraints, limit(PAGE_SIZE + 1)));
  const page = snap.docs.slice(0, PAGE_SIZE);
  return {
    logs: page.map((row) => ({ ...row.data(), id: row.id })),
    nextCursor: snap.size > PAGE_SIZE ? page.at(-1) : null,
  };
}
