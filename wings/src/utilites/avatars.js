// Preset profile pictures. The ids here must match isAvatarId() in
// firestore.rules. "" and "initials" both mean the letter fallback.

export const AVATAR_PRESETS = [
  { id: "bronze", label: "bronze", src: "bronze.svg" },
  { id: "silver", label: "silver", src: "silver.svg" },
  { id: "gold", label: "gold", src: "gold.svg" },
  { id: "platinum", label: "platinum", src: "platinum.svg" },
  { id: "diamond", label: "diamond", src: "diamond.svg" },
  { id: "ascendant", label: "ascendant", src: "ascended.svg" },
  { id: "ethereal", label: "ethereal", src: "ethereal.svg" },
  { id: "manna", label: "manna", src: "manna.svg" },
  { id: "pistol", label: "pistol", src: "skills/pistol-squat.svg" },
  { id: "vsit", label: "v-sit", src: "skills/v-sit.svg" },
  { id: "oahs", label: "handstand", src: "skills/assisted-oahs.svg" },
  { id: "assist-pistol", label: "assist pistol", src: "skills/assisted-pistol-squat.svg" },
  { id: "isit", label: "i-sit", src: "skills/i-sit.svg" },
  { id: "flag", label: "flag", src: "skills/oa-flag.svg" },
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
