// Preset profile pictures. The ids here must match isAvatarId() in
// firestore.rules. "" and "initials" both mean the letter fallback.
// Artwork is the existing skill drawing, copied out so these pages can load
// an image instead of the drawing module. Iron cross has no drawing yet.

export const AVATAR_PRESETS = [
  { id: "push-up", label: "push-up", src: "/avatars/push-up.svg" },
  { id: "tuck-planche", label: "tuck planche", src: "/avatars/tuck-planche.svg" },
  { id: "adv-tuck-planche", label: "adv tuck planche", src: "/avatars/adv-tuck-planche.svg" },
  { id: "straddle-planche", label: "straddle planche", src: "/avatars/straddle-planche.svg" },
  { id: "full-planche", label: "full planche", src: "/avatars/full-planche.svg" },
  { id: "pull-up", label: "pull-up", src: "/avatars/pull-up.svg" },
  { id: "muscle-up", label: "muscle-up", src: "/avatars/muscle-up.svg" },
  { id: "one-arm-pull-up", label: "one arm pull-up", src: "/avatars/one-arm-pull-up.svg" },
  { id: "tuck-front-lever", label: "tuck front lever", src: "/avatars/tuck-front-lever.svg" },
  { id: "adv-tuck-front-lever", label: "adv tuck front lever", src: "/avatars/adv-tuck-front-lever.svg" },
  { id: "straddle-front-lever", label: "straddle front lever", src: "/avatars/straddle-front-lever.svg" },
  { id: "half-lay-front-lever", label: "half lay front lever", src: "/avatars/half-lay-front-lever.svg" },
  { id: "full-front-lever", label: "full front lever", src: "/avatars/full-front-lever.svg" },
  { id: "handstand", label: "handstand", src: "/avatars/handstand.svg" },
  { id: "hspu", label: "hspu", src: "/avatars/hspu.svg" },
  { id: "one-arm-handstand", label: "one arm handstand", src: "/avatars/one-arm-handstand.svg" },
  { id: "oa-flag", label: "one arm flag", src: "/avatars/oa-flag.svg" },
  { id: "l-sit", label: "l-sit", src: "/avatars/l-sit.svg" },
  { id: "pistol-squat", label: "pistol squat", src: "/avatars/pistol-squat.svg" },
  { id: "squat", label: "squat", src: "/avatars/squat.svg" },
];

export const AVATAR_OPTIONS = [
  { id: "initials", label: "initials", src: "" },
  ...AVATAR_PRESETS,
];

const PRESET_BY_ID = new Map(AVATAR_PRESETS.map((preset) => [preset.id, preset]));

export function avatarPreset(avatarId) {
  if (typeof avatarId !== "string" || avatarId === "" || avatarId === "initials") return null;
  return PRESET_BY_ID.get(avatarId) || null;
}

export function storedAvatarId(value) {
  if (value === "" || value === "initials") return value;
  if (typeof value === "string" && PRESET_BY_ID.has(value)) return value;
  return null;
}

export function memberAvatarId(value) {
  const stored = storedAvatarId(typeof value === "string" ? value : "");
  return stored == null ? "" : stored;
}

export function avatarInitials(name) {
  const cleaned = String(name || "").trim().replace(/\s+/g, " ");
  if (!cleaned) return "w";
  const parts = cleaned.split(" ").filter(Boolean);
  const letters = parts.length >= 2
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`
    : parts[0].slice(0, 1);
  return letters.toLowerCase();
}
