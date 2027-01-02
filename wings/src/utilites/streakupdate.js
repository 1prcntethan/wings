function shiftDate(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function formatStreakDay(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDay(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function keptRestDays(previous, lastLog, current, today, type) {
  const window = new Set();
  if (current > 0 && /^\d{4}-\d{2}-\d{2}$/.test(lastLog)) {
    let cursor = parseDay(lastLog);
    for (let index = 0; index < current; index += 1) {
      window.add(formatStreakDay(cursor));
      cursor = shiftDate(cursor, -1);
    }
  }
  const kept = [];
  for (const key of Array.isArray(previous) ? previous : []) {
    if (typeof key !== "string" || !window.has(key) || key === today) continue;
    if (!kept.includes(key)) kept.push(key);
  }
  if (type === "rest" && window.has(today)) kept.push(today);
  return kept;
}

export function buildStreakUpdate(data, type, todayDate) {
  const streak = {
    current: 0,
    longest: 0,
    lastLog: null,
    lastLogType: null,
    restDays: [],
    ...(data.streak || {}),
  };

  const workoutCounter = Number(data.workout) || 0;
  const restCounter = Number(data.rest) || 0;

  const fitnessDay = todayDate instanceof Date ? todayDate : new Date();
  const today = formatStreakDay(fitnessDay);

  if (streak.lastLog === today) {
    const dayType = streak.lastLogType || "workout";
    if (type === "workout" && (dayType === "rest" || dayType === "day")) {
      const next = {
        streak: {
          current: streak.current,
          longest: streak.longest,
          lastLog: today,
          lastLogType: "workout",
          restDays: keptRestDays(streak.restDays, today, streak.current, today, "workout"),
        },
        workout: workoutCounter + 1,
        rest: dayType === "rest" ? Math.max(0, restCounter - 1) : restCounter,
      };
      return next;
    }
    return null;
  }

  const yesterdayStr = formatStreakDay(shiftDate(fitnessDay, -1));

  const newCurrent = streak.lastLog === yesterdayStr ? streak.current + 1 : 1;
  const newLongest = Math.max(streak.longest, newCurrent);
  const dayType = type === "rest" || type === "day" ? type : "workout";

  return {
    streak: {
      current: newCurrent,
      longest: newLongest,
      lastLog: today,
      lastLogType: dayType,
      restDays: keptRestDays(
        streak.restDays,
        today,
        newCurrent,
        today,
        dayType,
      ),
    },
    workout: dayType === "workout" ? workoutCounter + 1 : workoutCounter,
    rest: dayType === "rest" ? restCounter + 1 : restCounter,
  };
}
