export function isMissingIndexError(error) {
  return error?.code === "failed-precondition" && /index/i.test(String(error?.message || ""));
}

export const MISSING_INDEX_MESSAGE =
  "Workout stats are missing a database index. Your progress is still saved.";
