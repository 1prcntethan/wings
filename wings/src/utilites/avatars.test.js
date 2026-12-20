import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  AVATAR_OPTIONS,
  AVATAR_PRESETS,
  avatarInitials,
  avatarPreset,
  memberAvatarId,
  storedAvatarId,
} from "./avatars.js";

test("initials come from the display name", () => {
  assert.equal(avatarInitials("Ethan Smith"), "es");
  assert.equal(avatarInitials("  ada  "), "a");
  assert.equal(avatarInitials("bea"), "b");
  assert.equal(avatarInitials(""), "w");
  assert.equal(avatarInitials("   "), "w");
});

test("only catalog ids are stored", () => {
  assert.equal(storedAvatarId(""), "");
  assert.equal(storedAvatarId("initials"), "initials");
  assert.equal(storedAvatarId("handstand"), "handstand");
  assert.equal(storedAvatarId("one-arm-pull-up"), "one-arm-pull-up");
  assert.equal(storedAvatarId("HANDSTAND"), null);
  assert.equal(storedAvatarId("not-a-preset"), null);
  assert.equal(storedAvatarId("a".repeat(33)), null);
  assert.equal(storedAvatarId(12), null);
  assert.equal(memberAvatarId(undefined), "");
  assert.equal(memberAvatarId("pull-up"), "pull-up");
  assert.equal(memberAvatarId("gold"), "");
  assert.equal(memberAvatarId("manna"), "");
  assert.equal(memberAvatarId("nope"), "");
});

test("unknown pictures fall back to initials", () => {
  assert.equal(avatarPreset(""), null);
  assert.equal(avatarPreset("initials"), null);
  assert.equal(avatarPreset("missing"), null);
  assert.equal(avatarPreset("handstand")?.src, "/avatars/handstand.svg");
  assert.equal(avatarPreset("oa-flag")?.src, "/avatars/oa-flag.svg");
  assert.equal(avatarPreset("pistol-squat")?.src, "/avatars/pistol-squat.svg");
  assert.equal(avatarPreset("bronze"), null);
  assert.equal(avatarPreset("iron-cross"), null);
});

test("preset ids stay short and match the firestore rules", () => {
  const ids = AVATAR_PRESETS.map((preset) => preset.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(AVATAR_OPTIONS[0].id, "initials");
  for (const preset of AVATAR_PRESETS) {
    assert.ok(preset.id.length > 0);
    assert.ok(preset.id.length <= 32);
    assert.match(preset.id, /^[a-z0-9-]+$/);
    assert.ok(preset.src.startsWith("/avatars/"));
    assert.ok(preset.src.endsWith(".svg"));
  }

  const rules = readFileSync(new URL("../../../firestore.rules", import.meta.url), "utf8");
  const start = rules.indexOf("function isAvatarId");
  const block = rules.slice(start, start + 1200);
  const matched = block.match(/matches\('([^']*)'\)/);
  assert.ok(matched, "isAvatarId should check a preset pattern");
  const body = matched[1].slice(2, -2);
  const allowed = body.split("|").filter(Boolean).sort();
  assert.deepEqual(allowed, ["initials", ...ids].sort());
});
