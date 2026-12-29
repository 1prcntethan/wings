export function SquadStats({ overview, range, onRange }) {
  const participation = Math.round((overview?.participation || 0) * 100);
  const streak = overview?.members
    ? (Math.round((overview.streak || 0) * 10) / 10)
    : 0;

  return (
    <section className="squad-card" aria-label="Squad stats">
      <div className="squad-toggle" role="group" aria-label="Time range">
        <button type="button" aria-pressed={range === "week"} onClick={() => onRange("week")}>
          this week
        </button>
        <button type="button" aria-pressed={range === "last14"} onClick={() => onRange("last14")}>
          last 14 days
        </button>
      </div>
      <div className="squad-stats">
        <p><b>{overview?.days || 0}</b><span>days trained</span></p>
        <p><b>{overview?.minutes || 0}</b><span>minutes</span></p>
        <p><b>{overview?.sets || 0}</b><span>sets</span></p>
        <p><b>{overview?.workouts || 0}</b><span>workouts</span></p>
        <p><b>{participation}%</b><span>trained</span></p>
        <p><b>{streak}</b><span>avg streak</span></p>
      </div>
      <p className="squad-note">
        {overview?.durationNote
          ? "Minutes skip workouts that didn't record a duration."
          : "Days count once, no matter how many workouts you log."}
      </p>
    </section>
  );
}
