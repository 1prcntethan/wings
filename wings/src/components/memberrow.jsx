export function MemberRow({ place, username, rank, days, minutes, streak, you, children }) {
  return (
    <li className="squad-member">
      <span className="squad-place">{place}</span>
      <div>
        <p className="squad-handle">
          {username || "member"}
          {you ? <small>you</small> : null}
          {rank ? <small>{rank}</small> : null}
        </p>
        <p className="squad-meta">
          {days} {days === 1 ? "day" : "days"} · {minutes} min · {streak} day streak
        </p>
        {children}
      </div>
    </li>
  );
}
