import assert from "node:assert/strict";
import test from "node:test";
import { MAX_SESSION_MS, sessionReducer } from "./livesession.js";
import { formatDay } from "./workoutstats.js";
import { clearDraft, draftKey, expiredDraft, fitnessDayAt, openSession, readDraft, writeDraft } from "./sessiondraft.js";

function storage(t) {
  const data = new Map();
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => data.get(key) ?? null,
      setItem: (key, value) => data.set(key, value),
      removeItem: (key) => data.delete(key),
    },
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else delete globalThis.localStorage;
  });
  return data;
}

function start(uid, now = 0) {
  const actions = [
    { type: "addExercise", section: "primary" },
    { type: "updateExercise", id: "1", patch: { name: "Dip" } },
    { type: "start", now },
    { type: "completeSet", value: "6", now: now + 1000 },
  ];
  return actions.reduce(sessionReducer, openSession(uid, null, now));
}

test("switching accounts does not expose or overwrite drafts or copied workouts", (t) => {
  const data = storage(t);
  const a = start("alice");
  writeDraft(a);
  assert.equal(readDraft("bob"), null);
  assert.equal(expiredDraft("bob", MAX_SESSION_MS), null);
  const route = { ownerUid: "alice", fresh: true, log: { sections: { primary: a.exercises } } };
  assert.equal(openSession("bob", route).exercises.length, 0);
  assert.equal(openSession("alice", route, 2000).sessionId, a.sessionId);
  data.set(draftKey("bob"), data.get(draftKey("alice")));
  assert.equal(readDraft("bob"), null);
  const b = start("bob");
  writeDraft(b);
  clearDraft(a);
  assert.equal(readDraft("bob").sessionId, b.sessionId);
});

test("unowned backups and old locks are left alone and never claimed", (t) => {
  const data = storage(t);
  const legacy = JSON.stringify({ ...start("a"), ownerUid: undefined });
  data.set("wings-live-session", legacy);
  data.set("wings-session-finalize-lock", "1");
  assert.equal(expiredDraft("a", MAX_SESSION_MS), null);
  writeDraft(start("a"));
  assert.ok(expiredDraft("a", MAX_SESSION_MS));
  assert.equal(data.get("wings-live-session"), legacy);
});

test("an interrupted save stays recoverable and a late acknowledgement preserves the next draft", (t) => {
  storage(t);
  const original = start("a");
  writeDraft(original);
  const pending = expiredDraft("a", MAX_SESSION_MS);
  assert.equal(pending.finishedAt, MAX_SESSION_MS);
  assert.equal(openSession("a", null, MAX_SESSION_MS + 1).sessionId, pending.sessionId);
  assert.equal(expiredDraft("a", MAX_SESSION_MS * 3).sessionId, original.sessionId);
  clearDraft(original);
  const next = start("a");
  writeDraft(next);
  clearDraft(pending);
  assert.throws(() => writeDraft(pending), /Another session/);
  assert.equal(readDraft("a").sessionId, next.sessionId);
});

test("delayed expiry uses the capped end and the local 4am boundary", (t) => {
  storage(t);
  const startTime = new Date(2026, 0, 1, 23, 59).getTime();
  writeDraft(start("a", startTime));
  const ended = expiredDraft("a", new Date(2026, 0, 10).getTime());
  assert.equal(formatDay(fitnessDayAt(ended.finishedAt)), "2026-01-01");
  assert.equal(formatDay(fitnessDayAt(new Date(2026, 0, 2, 4, 0))), "2026-01-02");
  assert.equal(formatDay(fitnessDayAt(new Date(2026, 0, 1, 3, 59))), "2025-12-31");
});
