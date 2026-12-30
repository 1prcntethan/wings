import { isInviteCode } from "./squadstats.js";

export function inviteAfterUsername(state, uid, username) {
  const code = state?.inviteCode;
  if (!username || !uid || state?.inviteUid !== uid || typeof code !== "string" || !isInviteCode(code)) {
    return null;
  }
  return `/squad/join/${code}`;
}

export function squadMessage(error, copy) {
  if (Object.values(copy).includes(error?.message)) return error.message;
  switch (error?.code) {
    case "unavailable":
    case "deadline-exceeded":
      return "Couldn't reach the server. Check your connection and try again.";
    case "permission-denied":
      return "Couldn't make that change. Refresh your squad and try again.";
    default:
      return copy.save;
  }
}
