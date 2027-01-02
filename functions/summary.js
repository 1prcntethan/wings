// Squad member summaries are derived here from the member's own user doc
// and workout logs. Clients cannot write rp, rank, streak, stats, or skill counts.

const SUMMARY_DAYS = 14;
const MAX_DAY_SECONDS = 28800;
const MAX_DAY_SETS = 120;
const MAX_DAY_WORKOUTS = 20;
const MAX_RP = 1000;
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const AVATAR_PRESETS = new Set([
  "push-up",
  "tuck-planche",
  "adv-tuck-planche",
  "straddle-planche",
  "full-planche",
  "pull-up",
  "muscle-up",
  "one-arm-pull-up",
  "tuck-front-lever",
  "adv-tuck-front-lever",
  "straddle-front-lever",
  "half-lay-front-lever",
  "full-front-lever",
  "handstand",
  "hspu",
  "one-arm-handstand",
  "oa-flag",
  "l-sit",
  "pistol-squat",
  "squat",
]);

const SKILL_RP = new Map([
  ["assisted-push-up", 2],
  ["push-up", 2],
  ["dip", 4],
  ["elbow-lever", 7],
  ["planche-lean", 7],
  ["pseudo-push-up", 7],
  ["tuck-planche", 12],
  ["tuck-planche-pu", 12],
  ["adv-tuck-planche", 12],
  ["adv-tuck-planche-pu", 12],
  ["90-degree-hold", 12],
  ["back-lever", 20],
  ["super-adv-tuck-pl", 20],
  ["straddle-planche", 20],
  ["straddle-planche-pu", 20],
  ["half-lay-planche", 20],
  ["full-planche", 35],
  ["full-planche-pu", 66],
  ["one-arm-planche", 66],
  ["maltese", 66],
  ["pike-push-up", 7],
  ["crow-pose", 7],
  ["assisted-handstand", 7],
  ["handstand", 7],
  ["elevated-pike-pu", 12],
  ["bent-arm-press-to-hs", 12],
  ["straight-arm-press-to-hs", 12],
  ["bent-arm-stand", 12],
  ["assisted-hspu", 12],
  ["hspu", 12],
  ["deep-hspu", 20],
  ["90-degree-pu", 20],
  ["assisted-oahs", 20],
  ["oahs", 20],
  ["oa-flag", 20],
  ["assisted-inverted-row", 2],
  ["inverted-row", 2],
  ["tuck-fl", 7],
  ["tuck-fl-row", 7],
  ["pike-fl", 7],
  ["pike-fl-row", 7],
  ["adv-tuck-fl", 12],
  ["super-adv-tuck-fl", 20],
  ["adv-tuck-fl-row", 20],
  ["straddle-fl", 20],
  ["straddle-fl-row", 20],
  ["half-lay-fl", 20],
  ["full-front-lever", 20],
  ["full-fl-row", 20],
  ["front-lever-touch", 35],
  ["deadhang", 2],
  ["active-hang", 2],
  ["assisted-pull-up", 4],
  ["pull-up", 4],
  ["scapula pull-up", 4],
  ["chest pull-up", 7],
  ["waist pull-up", 12],
  ["muscle-up", 12],
  ["archer-pull-up", 12],
  ["clean-muscle-up", 20],
  ["assisted-oac", 20],
  ["assisted-oap", 20],
  ["oac-oap", 20],
  ["weighted-pull-ups", 12],
  ["iron-cross", 66],
  ["bodyweight-squat", 2],
  ["split-squat", 2],
  ["assisted-pistol-squat", 4],
  ["bulgarian-split-squat", 4],
  ["reverse-nordic-curl", 7],
  ["nordic-curl", 7],
  ["sissy-squat", 7],
  ["pistol-squat", 7],
  ["shrimp-squat", 12],
  ["dragon-pistol-squat", 12],
  ["sit-up", 2],
  ["hollow-body-hold", 2],
  ["l-sit-compression", 4],
  ["l-sit", 4],
  ["dragon-flag", 7],
  ["v-sit", 12],
  ["i-sit", 12],
  ["manna", 20],
  ["human-flag", 12],
  ["victorian", 35],
]);

const SKILL_RP_DENOMINATOR = [...SKILL_RP.values()].reduce((sum, points) => sum + points, 0);

const RANK_BANDS = [
  { name: "ethereal", min: 920 },
  { name: "ascendant", min: 800 },
  { name: "diamond", min: 630 },
  { name: "platinum", min: 430 },
  { name: "gold", min: 260 },
  { name: "silver", min: 120 },
  { name: "bronze", min: 1 },
];

function clampInt(value, max) {
  const number = Math.round(Number(value) || 0);
  if (number < 0) return 0;
  if (number > max) return max;
  return number;
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function formatDayKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseDayKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function shiftDayKey(key, days) {
  const next = parseDayKey(key);
  next.setDate(next.getDate() + days);
  return formatDayKey(next);
}

export function isDayKey(value) {
  return typeof value === "string" && DAY_PATTERN.test(value);
}

export function summaryStartDay(todayKey) {
  return shiftDayKey(todayKey, -(SUMMARY_DAYS - 1));
}

function memberAvatarId(value) {
  if (value === "" || value === "initials") return value;
  if (typeof value === "string" && AVATAR_PRESETS.has(value)) return value;
  return "";
}

function rankName(rp) {
  const score = Number(rp) || 0;
  for (const band of RANK_BANDS) {
    if (score >= band.min) return band.name;
  }
  return "unranked";
}

function displayedStreakValue(streak, todayKey) {
  const current = Number(streak?.current) || 0;
  const lastLog = streak?.lastLog || "";
  if (!lastLog || current <= 0) return 0;
  if (lastLog === todayKey || lastLog === shiftDayKey(todayKey, -1)) return current;
  return 0;
}

function personalRank(skills, streak, todayKey) {
  let points = 0;
  for (const [skillName, progress] of Object.entries(skills || {})) {
    if (typeof progress !== "number") continue;
    const weight = SKILL_RP.get(skillName) ?? 0;
    if (!weight) continue;
    points += weight * (progress / 3);
  }
  const streakShown = displayedStreakValue(streak, todayKey);
  const rp = clampInt(
    Math.round((points / SKILL_RP_DENOMINATOR) * 750) + Math.round(Math.sqrt(streakShown / 365) * 250),
    MAX_RP,
  );
  return { rp, rank: rankName(rp) };
}

function skillCounts(skills) {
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

function copyStreak(streak) {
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

function emptyStats(startDay) {
  return {
    startDay,
    days: Array(SUMMARY_DAYS).fill(0),
    seconds: Array(SUMMARY_DAYS).fill(0),
    sets: Array(SUMMARY_DAYS).fill(0),
    workouts: Array(SUMMARY_DAYS).fill(0),
  };
}

function statsFromLogs(logs, todayKey) {
  const startDay = summaryStartDay(todayKey);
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

export function buildMemberSummary({ username, user, logs, todayKey }) {
  const stats = statsFromLogs(logs, todayKey);
  const rank = personalRank(user?.skills, user?.streak, todayKey);
  const skills = skillCounts(user?.skills);
  return {
    username,
    avatarId: memberAvatarId(user?.avatarId),
    streak: copyStreak(user?.streak),
    rp: rank.rp,
    totalRP: rank.rp,
    rank: rank.rank,
    stats,
    skillsMastered: skills.mastered,
    skillsUnlocked: skills.unlocked,
  };
}
