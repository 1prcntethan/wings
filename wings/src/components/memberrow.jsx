import { Avatar } from "./Avatar.jsx";
import { RankMark } from "./rankmark.jsx";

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
  return (
    <li className={`squad-member${trainedToday ? " squad-member--today" : ""}`}>
      <span className="squad-place">{place}</span>
      <Avatar avatarId={avatarId} name={username} size="sm" decorative />
      <div>
        <p className="squad-handle">
          <RankMark name={rankName} />
          <span>{username || "member"}</span>
          {you ? <small>you</small> : null}
          {note ? <small>{note}</small> : null}
          {trainedToday ? <span className="squad-today">today</span> : null}
        </p>
        <p className="squad-meta">
          {days} {days === 1 ? "day" : "days"} · {minutes} min · {streak} day streak
        </p>
        {children}
      </div>
    </li>
  );
}
