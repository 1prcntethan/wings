import { RankMark } from "./rankmark.jsx";

function dayLabel(value) {
  const shown = Math.round((Number(value) || 0) * 10) / 10;
  return `${shown} ${shown === 1 ? "day" : "days"}`;
}

export function SquadRankCard({ group }) {
  const span = Math.max(1, (group?.max || 0) - (group?.min || 0));
  const fill = group?.until == null
    ? 100
    : Math.min(100, Math.max(0, (((group?.score || 0) - group.min) / span) * 100));

  return (
    <section className="squad-card squad-rank" aria-label="Squad rank">
      <div className="squad-rank-main">
        <RankMark name={group?.name} size="badge" />
        <div className="squad-rank-body">
          <div className="squad-rank-head">
            <h2>{group?.name || "unranked"}</h2>
            <p>{group?.score || 0} Rp</p>
          </div>
          <div
            className="squad-bar"
            role="progressbar"
            aria-valuemin={group?.min || 0}
            aria-valuemax={group?.max || 0}
            aria-valuenow={group?.score || 0}
            aria-label={`${group?.name || "unranked"} rank`}
          >
            <span
              style={{
                width: `${fill}%`,
                "--fill": `${Math.max(fill / 100, 0.001)}`,
              }}
            />
          </div>
          <p className="squad-rank-next">
            {group?.until == null ? "max rank reached" : `${group.until} Rp to ${group.next}`}
          </p>
          <p className="squad-note squad-rank-how">
            Member skill Rp (60%) + avg training days (40%).
          </p>
          <p className="squad-note">
            {Math.round(group?.avgRp || 0)} avg skill Rp · {dayLabel(group?.avgDays)} this week
          </p>
        </div>
      </div>
    </section>
  );
}