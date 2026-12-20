import { Avatar } from "./Avatar.jsx";
import { RankMark } from "./rankmark.jsx";

function TrainedTodayMark() {
  return (
    <span className="squad-today" role="img" aria-label="Trained today">
      <span className="squad-today-text">trained today</span>
      <span className="squad-today-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M5 12.5 9.5 17 19 7" />
        </svg>
      </span>
    </span>
  );
}

export function MemberRow({
  place,
  username,
  avatarId,
  rankName,
  note,
  days,
  minutes,
  streak,
  trainedToday,
  you,
  children,
}) {
  const handle = (username || "member").toLowerCase();

  return (
    <li className={`squad-member${trainedToday ? " squad-member--today" : ""}`}>
      <span className="squad-member-gutter" aria-hidden="true" />
      <span className="squad-place">{place}</span>
      <Avatar avatarId={avatarId} name={username} size="sm" decorative />
      <div className="squad-member-body">
        <p className="squad-handle">
          <RankMark name={rankName} size="row" />
          <span className="squad-handle-name">{handle}</span>
          {you ? <small>you</small> : null}
          {note ? <small>{note}</small> : null}
        </p>
        <p className="squad-meta">
          {days} {days === 1 ? "day" : "days"} · {minutes} min · {streak} day streak
        </p>
        {children}
      </div>
      {trainedToday ? (
        <TrainedTodayMark />
      ) : (
        <span className="squad-today-slot" aria-hidden="true" />
      )}
    </li>
  );
}