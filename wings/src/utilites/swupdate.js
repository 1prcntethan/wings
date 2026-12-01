// Old installed clients register with autoUpdate and never send SKIP_WAITING.
// A page that can show the update toast replies to WINGS_PROMPT_CHECK.
// Skip waiting when nobody can show that toast, and on a first install.

export function shouldSkipWaiting(replies) {
  const ready = (Array.isArray(replies) ? replies : []).filter((reply) => reply?.prompt);
  if (ready.length === 0) return true;
  return ready.every((reply) => !reply.hasController);
}
