import assert from "node:assert/strict";
import test from "node:test";
import { weekDots } from "./streakweek.js";

test("week dots fill the live streak and leave today open", () => {
  const dots = weekDots(new Date(2026, 10, 20), {
    current: 4,
    lastLog: "2026-11-19",
  });
  assert.deepEqual(
    dots.map((dot) => dot.state),
    ["logged", "logged", "logged", "logged", "today", "future", "future"],
  );
  assert.deepEqual(
    dots.map((dot) => dot.label),
    ["M", "T", "W", "T", "F", "S", "S"],
  );
});

test("a broken streak does not fill past days", () => {
  const dots = weekDots(new Date(2026, 10, 20), {
    current: 6,
    lastLog: "2026-11-17",
  });
  assert.equal(dots.filter((dot) => dot.state === "logged").length, 0);
  assert.equal(dots[4].state, "today");
});

test("a rest day in the live streak uses the rest mark", () => {
  const dots = weekDots(
    new Date(2026, 10, 20),
    { current: 4, lastLog: "2026-11-19", lastLogType: "rest" },
    ["2026-11-19"],
  );
  assert.deepEqual(
    dots.map((dot) => dot.state),
    ["logged", "logged", "logged", "rest", "today", "future", "future"],
  );
});

test("yesterday's rest stays a rest mark after reload", () => {
  const dots = weekDots(
    new Date(2026, 10, 20),
    { current: 4, lastLog: "2026-11-19", lastLogType: "rest" },
  );
  assert.equal(dots.find((dot) => dot.key === "2026-11-19")?.state, "rest");
});

test("an earlier rest day stays marked when the streak continues", () => {
  const dots = weekDots(
    new Date(2026, 10, 20),
    { current: 4, lastLog: "2026-11-20", lastLogType: "workout", restDays: ["2026-11-18"] },
    ["2026-11-18"],
  );
  assert.equal(dots.find((dot) => dot.key === "2026-11-18")?.state, "rest");
  assert.equal(dots.find((dot) => dot.key === "2026-11-20")?.state, "logged");
});

test("a workout after a rest day shows logged, not rest", () => {
  const dots = weekDots(
    new Date(2026, 10, 20),
    { current: 4, lastLog: "2026-11-20", lastLogType: "workout" },
    ["2026-11-20"],
  );
  assert.equal(dots.find((dot) => dot.key === "2026-11-20")?.state, "logged");
});
