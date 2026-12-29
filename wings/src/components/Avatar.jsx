import { avatarInitials, avatarPreset } from "../utilites/avatars.js";
import "./avatar.css";

export function Avatar({ avatarId, name, size = "md", className = "", decorative = false }) {
  const preset = avatarPreset(avatarId);
  const letters = avatarInitials(name);
  const label = preset ? preset.label : "initials";
  const classes = `avatar avatar--${size}${className ? ` ${className}` : ""}`;

  return (
    <span
      className={classes}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
    >
      {preset ? (
        <img src={preset.src} alt="" />
      ) : (
        <span className="avatar__letters">{letters}</span>
      )}
    </span>
  );
}
