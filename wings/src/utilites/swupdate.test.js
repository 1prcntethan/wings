import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { shouldSkipWaiting } from "./swupdate.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

test("old clients skip waiting and a page that can prompt does not", () => {
  assert.equal(shouldSkipWaiting([]), true);
  assert.equal(shouldSkipWaiting([null]), true);
  assert.equal(shouldSkipWaiting([{ prompt: true, hasController: false }]), true);
  assert.equal(shouldSkipWaiting([{ prompt: true, hasController: true }]), false);
  assert.equal(
    shouldSkipWaiting([null, { prompt: true, hasController: true }]),
    false,
  );
});

test("the prompt registration still claims clients after an old autoUpdate install", () => {
  const config = readFileSync(join(root, "vite.config.js"), "utf8");
  const migrate = readFileSync(join(root, "public/sw-migrate.js"), "utf8");
  assert.match(config, /registerType:\s*"prompt"/);
  assert.match(config, /clientsClaim:\s*true/);
  assert.match(config, /importScripts:\s*\["sw-migrate.js"\]/);
  assert.match(migrate, /skipWaiting/);
  assert.match(migrate, /clients\.claim/);
  assert.match(migrate, /WINGS_PROMPT_CHECK/);
});
