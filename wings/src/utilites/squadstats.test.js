import { skillCounts } from "./squadstats.js";
import { inviteAfterUsername, squadMessage } from "./squadnavigation.js";
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  buildMemberSummary,
  displayedStreakValue,
  fitnessKeyFromInstant,
  generateInviteCode,
  isInviteCode,
  joinedBeforeWeek,
  last7Range,
  mondayKey,
  normalizeSquadName,
  personalRank,
  pickSuccessor,
  memberTotalRp,
  rankMembers,
  rankProgress,
  squadGroupRank,
  squadNameError,
  squadOverview,
  squadTierName,
  trainedOnDay,
  statsFromLogs,
  summaryNeedsSync,
  thisWeekRange,
} from "./squadstats.js";

const TODAY = "2026-12-16";

function log(date, extra = {}) {
  return { date, setCount: 4, durationSec: 1800, ...extra };
}

describe("squad dates", () => {
  test("weeks start on Monday", () => {
    assert.equal(mondayKey("2026-12-16"), "2026-12-14");
    assert.equal(mondayKey("2026-12-14"), "2026-12-14");
    assert.equal(mondayKey("2026-12-20"), "2026-12-14");
    assert.deepEqual(thisWeekRange(TODAY), {
      kind: "week",
      start: "2026-12-14",
      end: "2026-12-20",
    });
    assert.deepEqual(last7Range(TODAY), {
      kind: "last7",
      start: "2026-12-10",
      end: "2026-12-16",
    });
  });

  test("a fitness day rolls back before 4 AM", () => {
    assert.equal(fitnessKeyFromInstant(new Date(2026, 11, 16, 3, 30)), "2026-12-15");
    assert.equal(fitnessKeyFromInstant(new Date(2026, 11, 16, 4, 0)), "2026-12-16");
  });
});

describe("squad summaries", () => {
  test("counts distinct days and clamps a day", () => {
    const stats = statsFromLogs([
      log("2026-12-16", { durationSec: 20000, setCount: 80 }),
      log("2026-12-16", { durationSec: 10000, setCount: 50 }),
      log("2026-12-15", { durationSec: null, setCount: 3 }),
      log("2026-11-01"),
    ], TODAY);
    assert.equal(stats.startDay, "2026-12-03");
    assert.equal(stats.days.at(-1), 1);
    assert.equal(stats.workouts.at(-1), 2);
    assert.equal(stats.seconds.at(-1), 28800);
    assert.equal(stats.sets.at(-1), 120);
    assert.equal(stats.days.at(-2), 1);
    assert.equal(stats.seconds.at(-2), 0);
    assert.equal(stats.days[0], 0);
  });

  test("a missing duration adds no minutes", () => {
    const summary = buildMemberSummary({
      username: "Ada",
      role: "owner",
      user: { skills: { dip: 3 }, streak: { current: 2, lastLog: TODAY, lastLogType: "workout" } },
      logs: [log(TODAY, { durationSec: undefined, setCount: 5 })],
      todayKey: TODAY,
    });
    assert.equal(summary.stats.seconds.at(-1), 0);
    assert.equal(summary.skillsMastered, 1);
    assert.equal(summary.skillsUnlocked, 1);
    assert.equal(summary.rank, personalRank({ dip: 3 }, summary.streak, TODAY).rank);
    assert.equal(summary.totalRP, summary.rp);
    assert.equal(summary.streak.current, 2);
    assert.equal(summary.avatarId, "");
  });

  test("a member summary copies a preset picture", () => {
    const summary = buildMemberSummary({
      username: "Ada",
      role: "member",
      user: { avatarId: "pull-up", skills: {}, streak: { current: 0, lastLog: null } },
      logs: [],
      todayKey: TODAY,
    });
    assert.equal(summary.avatarId, "pull-up");
    const initials = buildMemberSummary({
      username: "Ada",
      role: "member",
      user: { avatarId: "initials", skills: {}, streak: { current: 0, lastLog: null } },
      logs: [],
      todayKey: TODAY,
    });
    assert.equal(initials.avatarId, "initials");
    const junk = buildMemberSummary({
      username: "Ada",
      role: "member",
      user: { avatarId: "not-a-preset", skills: {}, streak: { current: 0, lastLog: null } },
      logs: [],
      todayKey: TODAY,
    });
    assert.equal(junk.avatarId, "");
  });

  test("an old streak displays as zero", () => {
    assert.equal(displayedStreakValue({ current: 9, lastLog: "2026-12-10" }, TODAY), 0);
    assert.equal(displayedStreakValue({ current: 4, lastLog: "2026-12-15" }, TODAY), 4);
  });

  test("skip a recompute when this fitness day is already synced", () => {
    const member = {
      stats: { startDay: "2026-12-03" },
      syncedKey: TODAY,
      totalRP: 0,
    };
    assert.equal(summaryNeedsSync(member, TODAY, false), false);
    assert.equal(summaryNeedsSync(member, TODAY, true), true);
    assert.equal(summaryNeedsSync(member, "2026-12-17", false), true);
    assert.equal(summaryNeedsSync({ stats: { startDay: "2026-12-02" }, syncedKey: TODAY, totalRP: 0 }, TODAY, false), true);
    assert.equal(summaryNeedsSync({ stats: { startDay: "2026-12-03" }, syncedKey: TODAY }, TODAY, false), true);
  });
});

describe("squad rank", () => {
  test("orders by days, then minutes, then streak", () => {
    const members = [
      {
        username: "Bea",
        streak: { current: 20, lastLog: TODAY },
        stats: statsFromLogs([log("2026-12-16", { durationSec: 600 })], TODAY),
      },
      {
        username: "Ada",
        streak: { current: 1, lastLog: TODAY },
        stats: statsFromLogs([
          log("2026-12-16", { durationSec: 60 }),
          log("2026-12-15", { durationSec: 60 }),
        ], TODAY),
      },
      {
        username: "Cy",
        streak: { current: 3, lastLog: TODAY },
        stats: statsFromLogs([log("2026-12-16", { durationSec: 3600 })], TODAY),
      },
    ];
    const ordered = rankMembers(members, thisWeekRange(TODAY), TODAY).map((member) => member.username);
    assert.deepEqual(ordered, ["Ada", "Cy", "Bea"]);
  });

  test("tier uses average days of counted members", () => {
    const weekStart = "2026-12-14";
    const before = new Date(2026, 11, 10, 12, 0);
    const during = new Date(2026, 11, 15, 12, 0);
    const quiet = {
      username: "Quiet",
      joinedAt: before,
      streak: { current: 0, lastLog: null },
      stats: statsFromLogs([], TODAY),
    };
    const active = {
      username: "Ada",
      joinedAt: before,
      streak: { current: 3, lastLog: TODAY },
      stats: statsFromLogs([
        log("2026-12-14"),
        log("2026-12-15"),
        log("2026-12-16"),
      ], TODAY),
    };
    const newbie = {
      username: "New",
      joinedAt: during,
      streak: { current: 0, lastLog: null },
      stats: statsFromLogs([], TODAY),
    };
    const overview = squadOverview([quiet, active, newbie], thisWeekRange(TODAY), TODAY);
    assert.equal(overview.counted, 2);
    assert.equal(overview.average, 1.5);
    assert.equal(overview.tier, "silver");
    assert.equal(overview.days, 3);
    assert.equal(overview.trained, 1);
    assert.equal(joinedBeforeWeek(during, weekStart), false);
    assert.equal(joinedBeforeWeek(before, weekStart), true);
  });

  test("tier bands", () => {
    assert.equal(squadTierName(0), "bronze");
    assert.equal(squadTierName(0.9), "bronze");
    assert.equal(squadTierName(1), "silver");
    assert.equal(squadTierName(1.9), "silver");
    assert.equal(squadTierName(2), "gold");
    assert.equal(squadTierName(3), "platinum");
    assert.equal(squadTierName(4), "diamond");
    assert.equal(squadTierName(5), "ascendant");
    assert.equal(squadTierName(6), "ethereal");
  });

  test("group rank mixes average rp and days", () => {
    const before = new Date(2026, 11, 10, 12, 0);
    const during = new Date(2026, 11, 15, 12, 0);
    const quiet = {
      username: "Quiet",
      joinedAt: before,
      totalRP: 0,
      rp: 0,
      stats: statsFromLogs([], TODAY),
    };
    const active = {
      username: "Ada",
      joinedAt: before,
      totalRP: 1000,
      stats: statsFromLogs([
        log("2026-12-14"),
        log("2026-12-15"),
        log("2026-12-16"),
        log("2026-12-17"),
        log("2026-12-18"),
        log("2026-12-19"),
      ], TODAY),
    };
    const newbie = {
      username: "New",
      joinedAt: during,
      totalRP: 900,
      stats: statsFromLogs([], TODAY),
    };
    const group = squadGroupRank([quiet, active, newbie], TODAY);
    assert.equal(group.counted, 2);
    assert.equal(group.avgRp, 460);
    assert.equal(group.avgDays, 1.5);
    assert.equal(memberTotalRp({ rp: 400 }), 400);
    assert.equal(memberTotalRp({ totalRP: 1000, rp: 10 }), 920);
    assert.equal(trainedOnDay(active.stats, TODAY), true);
    assert.equal(trainedOnDay(quiet.stats, TODAY), false);
    const bothZero = squadGroupRank([quiet], TODAY);
    assert.equal(bothZero.score, 0);
    assert.equal(bothZero.name, "unranked");
    const full = squadGroupRank([{
      joinedAt: before,
      totalRP: 920,
      stats: statsFromLogs([
        log("2026-12-14"),
        log("2026-12-15"),
        log("2026-12-16"),
        log("2026-12-17"),
        log("2026-12-18"),
        log("2026-12-19"),
      ], "2026-12-20"),
    }], "2026-12-20");
    assert.equal(full.score, 920);
    assert.equal(full.name, "ethereal");
    assert.equal(rankProgress(0).name, "unranked");
    assert.equal(rankProgress(1).name, "bronze");
    assert.equal(rankProgress(120).name, "silver");
    assert.equal(rankProgress(260).name, "gold");
    assert.equal(rankProgress(430).name, "platinum");
    assert.equal(rankProgress(630).name, "diamond");
    assert.equal(rankProgress(800).name, "ascendant");
    assert.equal(rankProgress(920).name, "ethereal");
  });

  test("ownership passes to the longest-standing member", () => {
    const next = pickSuccessor([
      { uid: "owner", joinedAt: 1 },
      { uid: "late", joinedAt: 30 },
      { uid: "early", joinedAt: 10 },
      { uid: "tie", joinedAt: 10 },
    ], "owner");
    assert.equal(next.uid, "early");
  });
});

describe("squad input", () => {
  test("names and codes", () => {
    assert.equal(squadNameError("morning crew"), "");
    assert.notEqual(squadNameError("a"), "");
    assert.equal(squadNameError(normalizeSquadName("  spaced  ")), "");
    assert.notEqual(squadNameError("bad!"), "");
    assert.equal(isInviteCode(generateInviteCode(() => 0)), true);
    assert.equal(isInviteCode("ABC"), false);
  });
});

test("username setup returns only to a valid invite for the same user", () => {
  const state = { inviteCode: "abcd1234", inviteUid: "me" };
  assert.equal(inviteAfterUsername(state, "me", "Ada"), "/squad/join/abcd1234");
  assert.equal(inviteAfterUsername(state, "other", "Ada"), null);
  assert.equal(inviteAfterUsername(state, "me", ""), null);
  assert.equal(inviteAfterUsername({ ...state, inviteCode: "../other" }, "me", "Ada"), null);
  assert.equal(inviteAfterUsername(null, "me", "Ada"), null);
});

test("squad actions only expose known messages", () => {
  const copy = { full: "That squad is full.", save: "Try again." };
  assert.equal(squadMessage(new Error(copy.full), copy), copy.full);
  assert.equal(squadMessage(new Error("internal details"), copy), copy.save);
  assert.match(squadMessage({ code: "permission-denied", message: "internal" }, copy), /Refresh/);
  assert.match(squadMessage({ code: "unavailable" }, copy), /connection/);
});

test("retired Butterfly progress does not inflate Iron Cross totals", () => {
  assert.deepEqual(skillCounts({ butterfly: 3, "iron-cross": 1 }), { mastered: 0, unlocked: 1 });
});
