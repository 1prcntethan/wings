// Loaded by the generated service worker. Keep the decision in sync with
// shouldSkipWaiting in src/utilites/swupdate.js.
const PROMPT_CHECK = "WINGS_PROMPT_CHECK";
const PROMPT_READY = "WINGS_PROMPT_READY";
const REPLY_MS = 150;

function shouldSkipWaiting(replies) {
  const ready = replies.filter((reply) => reply && reply.prompt);
  if (ready.length === 0) return true;
  return ready.every((reply) => !reply.hasController);
}

function ask(client) {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(null), REPLY_MS);
    channel.port1.onmessage = (event) => {
      clearTimeout(timer);
      const data = event.data;
      resolve(data && data.type === PROMPT_READY ? data : null);
    };
    try {
      client.postMessage({ type: PROMPT_CHECK }, [channel.port2]);
    } catch {
      clearTimeout(timer);
      resolve(null);
    }
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true,
    });
    const replies = await Promise.all(windows.map((client) => ask(client)));
    if (shouldSkipWaiting(replies)) await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
