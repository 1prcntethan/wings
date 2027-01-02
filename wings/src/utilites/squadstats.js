import { memberAvatarId } from "./avatars.js";
import { skillRP, skillRPDenominator } from "./skilltorp.js";

export const SQUAD_MAX_MEMBERS = 10;
export const SUMMARY_DAYS = 14;
export const MAX_DAY_SECONDS = 28800;
export const MAX_DAY_SETS = 120;
export const MAX_DAY_WORKOUTS = 20;
export const MAX_RP = 1000;

const SQUAD_NAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9 _-]{1,29}$/;
const INVITE_CODE_PATTERN = /^[a-z0-9]{8}$/;
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const CODE_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

export const SQUAD_NAME_RULE =
  "Use 2–30 characters. Start with a letter or number. Letters, numbers, spaces, _ and - only.";

const RANK_BANDS = [
  { name: "ethereal", min: 920 },
  { name: "ascendant", min: 800 },
  { name: "diamond", min: 630 },
  { name: "platinum", min: 430 },
  { name: "gold", min: 260 },
  { name: "silver", min: 120 },
  { name: "bronze", min: 1 },
];

export function normalizeSquadName(value) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ");
}

export function squadNameError(value) {
  if (value === "") return "";
  if (!isSquadName(value)) return SQUAD_NAME_RULE;
  return "";
}

export function isSquadName(value) {
  return typeof value === "string"
    && value.length >= 2
    && value.length <= 30
    && SQUAD_NAME_PATTERN.test(value)
    && !value.includes("  ")
    && !value.endsWith(" ");
}

export function normalizeInviteCode(value) {
  if (typeof value !== "string") return "";
  return value.trim().toLowerCase();
}

export function isInviteCode(value) {
  return INVITE_CODE_PATTERN.test(value);
}

export function generateInviteCode(random = Math.random) {
  let code = "";
  for (let index = 0; index < 8; index += 1) {
    const pick = Math.floor(random() * CODE_ALPHABET.length);
    code += CODE_ALPHABET[pick] || "a";
  }
  return code;
}

export function inviteLink(code) {
  return `https://wingssw.com/#/squad/join/${code}`;
}

function pad(value) {
  return String(value).padStart(2, "0");
}

export function formatDayKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseDayKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function shiftDayKey(key, days) {
  const next = parseDayKey(key);
  next.setDate(next.getDate() + days);
  return formatDayKey(next);
}

export function fitnessKeyFromInstant(instant) {
  const date = instant instanceof Date ? new Date(instant.getTime()) : new Date(instant);
  if (Number.isNaN(date.getTime())) return "";
  if (date.getHours() < 4) date.setDate(date.getDate() - 1);
  return formatDayKey(date);
}

export function mondayKey(todayKey) {
  const date = parseDayKey(todayKey);
  const monday = new Date(date);
  monday.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return formatDayKey(monday);
}

export function summaryWindow(todayKey) {
  return {
    startDay: shiftDayKey(todayKey, -(SUMMARY_DAYS - 1)),
    todayKey,
  };
}

export function thisWeekRange(todayKey) {
  const start = mondayKey(todayKey);
  return { kind: "week", start, end: shiftDayKey(start, 6) };
}

export function last7Range(todayKey) {
  return { kind: "last7", start: shiftDayKey(todayKey, -6), end: todayKey };
}

export function last14Range(todayKey) {
  const { startDay, todayKey: end } = summaryWindow(todayKey);
  return { kind: "last14", start: startDay, end };
}

function clampInt(value, max) {
  const number = Math.round(Number(value) || 0);
  if (number < 0) return 0;
  if (number > max) return max;
  return number;
}

export function emptyStats(startDay) {
  return {
    startDay,
    days: Array(SUMMARY_DAYS).fill(0),
    seconds: Array(SUMMARY_DAYS).fill(0),
    sets: Array(SUMMARY_DAYS).fill(0),
    workouts: Array(SUMMARY_DAYS).fill(0),
  };
}

export function statsFromLogs(logs, todayKey) {
  const { startDay } = summaryWindow(todayKey);
  const stats = emptyStats(startDay);
  const grouped = new Map();
  for (const log of logs || []) {
    const key = typeof log?.date === "string" ? log.date : "";
    if (!DAY_PATTERN.test(key)) continue;
    if (key < startDay || key > todayKey) continue;
    const bucket = grouped.get(key) || [];
    bucket.push(log);
    grouped.set(key, bucket);
  }
  for (let index = 0; index < SUMMARY_DAYS; index += 1) {
    const key = shiftDayKey(startDay, index);
    const dayLogs = grouped.get(key) || [];
    let seconds = 0;
    let sets = 0;
    for (const log of dayLogs) {
      seconds += Number(log?.durationSec) > 0 ? Number(log.durationSec) : 0;
      sets += Number(log?.setCount) > 0 ? Number(log.setCount) : 0;
    }
    const workouts = clampInt(dayLogs.length, MAX_DAY_WORKOUTS);
    stats.workouts[index] = workouts;
    stats.days[index] = workouts > 0 ? 1 : 0;
    stats.seconds[index] = clampInt(seconds, MAX_DAY_SECONDS);
    stats.sets[index] = clampInt(sets, MAX_DAY_SETS);
  }
  return stats;
}

export function sumWindow(stats, start, end) {
  const result = { days: 0, seconds: 0, sets: 0, workouts: 0, minutes: 0 };
  if (!stats || !DAY_PATTERN.test(stats.startDay)) return result;
  for (let index = 0; index < SUMMARY_DAYS; index += 1) {
    const key = shiftDayKey(stats.startDay, index);
    if (key < start || key > end) continue;
    result.days += stats.days?.[index] ? 1 : 0;
    result.seconds += Number(stats.seconds?.[index]) || 0;
    result.sets += Number(stats.sets?.[index]) || 0;
    result.workouts += Number(stats.workouts?.[index]) || 0;
  }
  result.minutes = Math.round(result.seconds / 60);
  return result;
}

export function rankName(rp) {
  const score = Number(rp) || 0;
  for (const band of RANK_BANDS) {
    if (score >= band.min) return band.name;
  }
  return "unranked";
}

export function displayedStreakValue(streak, todayKey) {
  const current = Number(streak?.current) || 0;
  const lastLog = streak?.lastLog || "";
  if (!lastLog || current <= 0) return 0;
  if (lastLog === todayKey || lastLog === shiftDayKey(todayKey, -1)) return current;
  return 0;
}

export function personalRank(skills, streak, todayKey) {
  let points = 0;
  for (const [skillName, progress] of Object.entries(skills || {})) {
    if (typeof progress !== "number") continue;
    const weight = skillRP.get(skillName) ?? 0;
    if (!weight) continue;
    points += weight * (progress / 3);
  }
  const streakShown = displayedStreakValue(streak, todayKey);
  const denominator = skillRPDenominator || 1;
  const rp = clampInt(
    Math.round((points / denominator) * 750) + Math.round(Math.sqrt(streakShown / 365) * 250),
    MAX_RP,
  );
  return { rp, rank: rankName(rp) };
}

export function skillCounts(skills) {
  let mastered = 0;
  let unlocked = 0;
  for (const [id, progress] of Object.entries(skills || {})) {
    if (id === "butterfly") continue;
    if (typeof progress !== "number") continue;
    if (progress >= 1) unlocked += 1;
    if (progress === 3) mastered += 1;
  }
  return {
    mastered: clampInt(mastered, 120),
    unlocked: clampInt(unlocked, 120),
  };
}

export function copyStreak(streak) {
  const lastLog = typeof streak?.lastLog === "string" && DAY_PATTERN.test(streak.lastLog)
    ? streak.lastLog
    : null;
  const lastLogType = streak?.lastLogType === "workout"
    || streak?.lastLogType === "rest"
    || streak?.lastLogType === "day"
    ? streak.lastLogType
    : null;
  return {
    current: clampInt(streak?.current, 20000),
    lastLog,
    lastLogType,
  };
}

function joinedMillis(joinedAt) {
  if (!joinedAt) return 0;
  if (typeof joinedAt.toMillis === "function") return joinedAt.toMillis();
  if (joinedAt instanceof Date) return joinedAt.getTime();
  if (typeof joinedAt === "number") return joinedAt;
  if (typeof joinedAt.seconds === "number") return joinedAt.seconds * 1000;
  const parsed = new Date(joinedAt);
  return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime();
}

export function joinedBeforeWeek(joinedAt, weekStartKey) {
  const millis = joinedMillis(joinedAt);
  if (!millis) return false;
  const key = fitnessKeyFromInstant(new Date(millis));
  return Boolean(key) && key < weekStartKey;
}

export function pickSuccessor(members, ownerUid) {
  const others = (members || []).filter((member) => {
    const id = member?.uid || member?.id;
    return id && id !== ownerUid;
  });
  others.sort((a, b) => {
    const gap = joinedMillis(a.joinedAt) - joinedMillis(b.joinedAt);
    if (gap !== 0) return gap;
    return String(a.uid || a.id).localeCompare(String(b.uid || b.id));
  });
  return others[0] || null;
}

export function squadTierName(average) {
  const value = Number(average) || 0;
  if (value >= 6) return "ethereal";
  if (value >= 5) return "ascendant";
  if (value >= 4) return "diamond";
  if (value >= 3) return "platinum";
  if (value >= 2) return "gold";
  if (value >= 1) return "silver";
  return "bronze";
}

export function rankMembers(members, range, todayKey) {
  return [...(members || [])].sort((a, b) => {
    const aWindow = sumWindow(a.stats, range.start, range.end);
    const bWindow = sumWindow(b.stats, range.start, range.end);
    if (bWindow.days !== aWindow.days) return bWindow.days - aWindow.days;
    if (bWindow.seconds !== aWindow.seconds) return bWindow.seconds - aWindow.seconds;
    const streakGap = displayedStreakValue(b.streak, todayKey) - displayedStreakValue(a.streak, todayKey);
    if (streakGap !== 0) return streakGap;
    return String(a.username || "").localeCompare(String(b.username || ""));
  });
}

export function squadOverview(members, range, todayKey) {
  const list = members || [];
  const week = thisWeekRange(todayKey);
  let days = 0;
  let seconds = 0;
  let sets = 0;
  let workouts = 0;
  let streak = 0;
  let trained = 0;
  let counted = 0;
  let countedDays = 0;
  for (const member of list) {
    const slice = sumWindow(member.stats, range.start, range.end);
    const weekSlice = sumWindow(member.stats, week.start, week.end);
    days += slice.days;
    seconds += slice.seconds;
    sets += slice.sets;
    workouts += slice.workouts;
    streak += displayedStreakValue(member.streak, todayKey);
    if (slice.days > 0) trained += 1;
    const counts = joinedBeforeWeek(member.joinedAt, week.start) || weekSlice.days > 0;
    if (counts) {
      counted += 1;
      countedDays += weekSlice.days;
    }
  }
  const average = counted > 0 ? countedDays / counted : 0;
  return {
    days,
    seconds,
    minutes: Math.round(seconds / 60),
    sets,
    workouts,
    streak: list.length ? streak / list.length : 0,
    trained,
    members: list.length,
    participation: list.length ? trained / list.length : 0,
    average,
    counted,
    tier: squadTierName(average),
    durationNote: workouts > 0,
  };
}

export function summaryNeedsSync(member, todayKey, dirty) {
  if (dirty || !member?.stats) return true;
  if (typeof member.totalRP !== "number") return true;
  const { startDay } = summaryWindow(todayKey);
  if (member.stats.startDay !== startDay) return true;
  const syncedKey = member.syncedKey || "";
  return syncedKey !== todayKey;
}

export function memberTotalRp(member) {
  const raw = typeof member?.totalRP === "number" ? member.totalRP : Number(member?.rp);
  if (!Number.isFinite(raw)) return 0;
  return Math.min(920, Math.max(0, raw));
}

export function trainedOnDay(stats, dayKey) {
  if (!stats || !DAY_PATTERN.test(stats.startDay) || !DAY_PATTERN.test(dayKey)) return false;
  for (let index = 0; index < SUMMARY_DAYS; index += 1) {
    if (shiftDayKey(stats.startDay, index) !== dayKey) continue;
    return stats.days?.[index] === 1;
  }
  return false;
}

export function rankProgress(score) {
  const value = clampInt(score, 920);
  if (value >= 920) return { name: "ethereal", min: 920, max: 920, next: "", until: null, score: value };
  if (value >= 800) return { name: "ascendant", min: 800, max: 920, next: "ethereal", until: 920 - value, score: value };
  if (value >= 630) return { name: "diamond", min: 630, max: 800, next: "ascendant", until: 800 - value, score: value };
  if (value >= 430) return { name: "platinum", min: 430, max: 630, next: "diamond", until: 630 - value, score: value };
  if (value >= 260) return { name: "gold", min: 260, max: 430, next: "platinum", until: 430 - value, score: value };
  if (value >= 120) return { name: "silver", min: 120, max: 260, next: "gold", until: 260 - value, score: value };
  if (value > 0) return { name: "bronze", min: 0, max: 120, next: "silver", until: 120 - value, score: value };
  return { name: "unranked", min: 0, max: 1, next: "bronze", until: 1, score: 0 };
}

export function squadGroupRank(members, todayKey) {
  const week = thisWeekRange(todayKey);
  let counted = 0;
  let rpSum = 0;
  let daySum = 0;
  for (const member of members || []) {
    const weekSlice = sumWindow(member.stats, week.start, week.end);
    const counts = joinedBeforeWeek(member.joinedAt, week.start) || weekSlice.days > 0;
    if (!counts) continue;
    counted += 1;
    rpSum += memberTotalRp(member);
    daySum += weekSlice.days;
  }
  const avgRp = counted > 0 ? rpSum / counted : 0;
  const avgDays = counted > 0 ? daySum / counted : 0;
  const score = avgRp === 0 && avgDays === 0
    ? 0
    : Math.round((0.6 * Math.min(avgRp, 920)) + (0.4 * (Math.min(avgDays, 5) / 5) * 920));
  return {
    ...rankProgress(score),
    avgRp,
    avgDays,
    counted,
  };
}

export function buildMemberSummary({ username, role, user, logs, todayKey }) {
  const stats = statsFromLogs(logs, todayKey);
  const rank = personalRank(user?.skills, user?.streak, todayKey);
  const skills = skillCounts(user?.skills);
  return {
    username,
    avatarId: memberAvatarId(user?.avatarId),
    role,
    streak: copyStreak(user?.streak),
    rp: rank.rp,
    totalRP: rank.rp,
    rank: rank.rank,
    stats,
    skillsMastered: skills.mastered,
    skillsUnlocked: skills.unlocked,
    syncedKey: todayKey,
  };
}
