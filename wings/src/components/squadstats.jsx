import { parseDayKey, shiftDayKey, trainedOnDay } from "../utilites/squadstats.js";
import { TrainingIcon } from "./trainingicons";

function Attendance({ members, period, todayKey }) {
  const days = period.kind === "week" ? 7 : 14;
  return (
    <ol className="squad-attendance" aria-label="Members who trained each day">
      {Array.from({ length: days }, (_, index) => {
        const key = shiftDayKey(period.start, index);
        const date = parseDayKey(key);
        const future = key > todayKey;
        const count = members.filter(member => trainedOnDay(member.stats, key)).length;
        const label = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
        const detail = future ? label : `${label} · ${count} of ${members.length} trained`;
        return (
          <li key={key} title={detail} aria-label={detail} aria-current={key === todayKey ? "date" : undefined}>
            <span>{future ? "–" : count}</span>
            <div><span style={{ height: `${100 * count / Math.max(1, members.length)}%` }} /></div>
            <span>{date.toLocaleDateString("en-US", { weekday: "narrow" })}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function SquadStats({ overview, members, period, todayKey }) {
  const participation = Math.round(overview.participation * 100);
  const stats = [
    ["workouts", overview.workouts, "workouts"],
    ["time", overview.minutes, "minutes"],
    ["sets", overview.sets, "sets"],
    ["activity", overview.days, "days trained"],
    ["members", `${participation}%`, "trained"],
    ["streak", Math.round(overview.streak * 10) / 10, "avg streak"],
  ];

  return (
    <section className="squad-card squad-summary" aria-label="Squad stats">
      <h2>activity</h2>
      <p className="squad-note">Members trained per day</p>
      <Attendance members={members} period={period} todayKey={todayKey} />
      <div className="squad-stats">
        {stats.map(([icon, value, label]) => (
          <p key={icon}>
            <TrainingIcon name={icon} />
            <b>{value}</b>
            <span>{label}</span>
          </p>
        ))}
      </div>
      <p className="squad-note">
        {overview.durationNote
          ? "Minutes skip workouts that didn't record a duration."
          : "Days count once, no matter how many workouts you log."}
      </p>
    </section>
  );
}
