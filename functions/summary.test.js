import assert from "node:assert/strict";
import test from "node:test";
import { buildMemberSummary } from "./summary.js";

const TODAY = "2026-12-16";

test("a squad summary is derived from the member's own skills, streak, and logs", () => {
  const summary = buildMemberSummary({
    username: "Ada",
    user: {
      avatarId: "pull-up",
      skills: { dip: 3 },
      streak: { current: 2, lastLog: TODAY, lastLogType: "day" },
    },
    logs: [{ date: TODAY, durationSec: 600, setCount: 4 }],
    todayKey: TODAY,
  });
  assert.equal(summary.username, "Ada");
  assert.equal(summary.avatarId, "pull-up");
  assert.equal(summary.streak.lastLogType, "day");
  assert.equal(summary.skillsMastered, 1);
  assert.equal(summary.stats.days.at(-1), 1);
  assert.equal(summary.stats.seconds.at(-1), 600);
  assert.ok(summary.rp > 0);
  assert.equal(summary.totalRP, summary.rp);
});

test("a logged day does not count as a squad day trained", () => {
  const summary = buildMemberSummary({
    username: "Ada",
    user: {
      skills: {},
      streak: { current: 1, lastLog: TODAY, lastLogType: "day" },
    },
    logs: [],
    todayKey: TODAY,
  });
  assert.equal(summary.stats.days.at(-1), 0);
  assert.equal(summary.stats.workouts.at(-1), 0);
});
