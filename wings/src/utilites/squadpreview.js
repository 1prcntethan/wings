import { formatDate, getFitnessDateObject } from "../config/firestore.js";
import { designPreviewRequested } from "./designpreview.js";
import { statsFromLogs } from "./squadstats.js";

const SQUAD_PREVIEW_SESSION_KEY = "wings-squad-preview";

export function squadPreviewScreen() {
  if (!designPreviewRequested()) return "";
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get("squad");
  if (fromUrl) {
    try {
      sessionStorage.setItem(SQUAD_PREVIEW_SESSION_KEY, fromUrl);
    } catch {
      // Fall back to default for this navigation.
    }
    return fromUrl;
  }
  try {
    return sessionStorage.getItem(SQUAD_PREVIEW_SESSION_KEY) || "home";
  } catch {
    return "home";
  }
}

function logsOn(todayKey, daysBack, seconds, sets) {
  return daysBack.map((back) => ({
    date: shift(todayKey, -back),
    durationSec: seconds,
    setCount: sets,
  }));
}

function shift(key, days) {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function previewSquadHome() {
  const todayKey = formatDate(getFitnessDateObject());
  const joined = new Date(2020, 0, 1);
  const members = [
    {
      id: "preview-ada",
      uid: "preview-ada",
      username: "ada",
      avatarId: "pull-up",
      role: "owner",
      ownerUid: "preview-ada",
      joinedAt: joined,
      streak: { current: 6, lastLog: todayKey, lastLogType: "workout" },
      rp: 140,
      rank: "silver",
      stats: statsFromLogs(logsOn(todayKey, [0, 2], 1800, 12), todayKey),
      skillsMastered: 4,
      skillsUnlocked: 9,
    },
    {
      id: "preview-bea",
      uid: "preview-bea",
      username: "bea",
      avatarId: "full-planche",
      role: "member",
      ownerUid: "preview-ada",
      joinedAt: joined,
      streak: { current: 12, lastLog: todayKey, lastLogType: "workout" },
      rp: 280,
      rank: "gold",
      stats: statsFromLogs(logsOn(todayKey, [1], 3600, 20), todayKey),
      skillsMastered: 8,
      skillsUnlocked: 14,
    },
    {
      id: "preview-cy",
      uid: "preview-cy",
      username: "cy",
      avatarId: "initials",
      role: "member",
      ownerUid: "preview-ada",
      joinedAt: joined,
      streak: { current: 2, lastLog: shift(todayKey, -1), lastLogType: "workout" },
      rp: 40,
      rank: "bronze",
      stats: statsFromLogs(logsOn(todayKey, [0, 1, 3], 900, 8), todayKey),
      skillsMastered: 1,
      skillsUnlocked: 3,
    },
  ];
  return {
    squad: {
      name: "morning crew",
      ownerUid: "preview-ada",
      memberCount: 3,
      maxMembers: 10,
      inviteCode: "crewada1",
      deleted: false,
    },
    members,
    username: "ada",
    uid: "preview-ada",
  };
}
