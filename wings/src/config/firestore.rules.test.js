import { workoutPage } from "./workoutpages.js";
import { latestWorkoutQuery, persistSession, workoutRecord } from "./workoutwrites.js";
import { clearStalePointer, markAccountDeleting } from "./deletion.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, describe, test } from "node:test";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from "@firebase/rules-unit-testing";
import {
  addDoc,
  writeBatch,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  runTransaction,
  setDoc,
  setLogLevel,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { skillDB } from "../utilites/skilltodb.js";

// These tests load firestore.rules into the local emulator. demo-* never
// reaches a live Firebase project, and the suite refuses any other host.
const PROJECT_ID = "demo-wings";
const emulatorHost = globalThis.process?.env?.FIRESTORE_EMULATOR_HOST ?? "";

if (!PROJECT_ID.startsWith("demo-")) {
  throw new Error("Refusing to run rules tests against a live project.");
}
if (!/^(127\.0\.0\.1|localhost):\d+$/.test(emulatorHost)) {
  throw new Error(
    "Firestore rules tests require the local emulator (FIRESTORE_EMULATOR_HOST).",
  );
}

setLogLevel("silent");

const skillIds = [...new Set(skillDB.values())];
let testEnv;

function dbFor(uid) {
  return testEnv
    .authenticatedContext(uid, { email: `${uid}@example.com` })
    .firestore();
}

function userDoc(db, uid) {
  return doc(db, "users", uid);
}

function newUser(uid) {
  return {
    schemaVersion: 2,
    email: `${uid}@example.com`,
    authUID: uid,
    createdAt: serverTimestamp(),
    streak: { current: 0, longest: 0, lastLog: null },
    workout: 0,
    rest: 0,
    skills: { push: null, pull: null },
  };
}

function utcDay() {
  return new Date().toISOString().slice(0, 10);
}

async function createUser(uid) {
  const db = dbFor(uid);
  await assertSucceeds(
    setDoc(userDoc(db, uid), newUser(uid), { merge: true }),
  );
  return db;
}

function skillWrite(db, uid, skillId, progress) {
  return updateDoc(userDoc(db, uid), {
    [`skills.${skillId}`]: progress,
    updatedAt: serverTimestamp(),
  });
}

async function assertDenied(write) {
  const error = await assertFails(write);
  assert.equal(error.code, "permission-denied");
}

before(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules: readFileSync(
        new URL("../../../firestore.rules", import.meta.url),
        "utf8",
      ),
      host: "127.0.0.1",
      port: Number(emulatorHost.split(":")[1]),
    },
  });
});

after(async () => {
  await testEnv?.cleanup();
});

describe("skill progress rules", { concurrency: 1 }, () => {
  test("a new user's first skill write saves, then a later change saves", async () => {
    const uid = "new-user";
    const db = await createUser(uid);

    await assertSucceeds(skillWrite(db, uid, "dip", 1));
    const created = await getDoc(userDoc(db, uid));
    assert.equal(created.data().skills.dip, 1);
    assert.equal(created.data().skills.push, null);
    assert.equal(created.data().skills.pull, null);

    await assertSucceeds(skillWrite(db, uid, "dip", 3));
    const updated = await getDoc(userDoc(db, uid));
    assert.equal(updated.data().skills.dip, 3);
  });

  test("Iron Cross progress is independent of legacy Butterfly progress", async () => {
    const uid = "rings-progress";
    const db = await createUser(uid);
    await assertSucceeds(skillWrite(db, uid, "butterfly", 3));
    assert.equal((await getDoc(userDoc(db, uid))).data().skills["iron-cross"], undefined);
    await assertSucceeds(skillWrite(db, uid, "iron-cross", 1));
    const { skills } = (await getDoc(userDoc(db, uid))).data();
    assert.equal(skills.butterfly, 3);
    assert.equal(skills["iron-cross"], 1);
  });

  test("every catalog skill can be added and then updated on one account", async () => {
    const uid = "catalog";
    const db = await createUser(uid);

    for (const skillId of skillIds) {
      await assertSucceeds(skillWrite(db, uid, skillId, 1));
    }

    const saved = await getDoc(userDoc(db, uid));
    for (const skillId of skillIds) {
      assert.equal(saved.data().skills[skillId], 1);
      await assertSucceeds(skillWrite(db, uid, skillId, 2));
    }

    const changed = await getDoc(userDoc(db, uid));
    for (const skillId of skillIds) {
      assert.equal(changed.data().skills[skillId], 2);
    }
    assert.equal(changed.data().skills.push, null);
  });

  test("statuses outside 0-3 are rejected", async () => {
    const uid = "bad-status";
    const db = await createUser(uid);

    for (const progress of [0, 1, 2, 3]) {
      await assertSucceeds(skillWrite(db, uid, "push-up", progress));
    }
    for (const progress of [4, -1, 1.5, "1", null, true]) {
      await assertDenied(skillWrite(db, uid, "push-up", progress));
    }

    const saved = await getDoc(userDoc(db, uid));
    assert.equal(saved.data().skills["push-up"], 3);
  });

  test("an unknown skill id is rejected", async () => {
    const uid = "unknown-skill";
    const db = await createUser(uid);
    await assertDenied(skillWrite(db, uid, "not-a-skill", 1));
    await assertDenied(skillWrite(db, uid, "push", 2));
  });

  test("another user and a signed-out client cannot write progress", async () => {
    const uid = "owner";
    await createUser(uid);
    const owner = dbFor(uid);
    await assertSucceeds(skillWrite(owner, uid, "handstand", 2));

    const intruder = dbFor("intruder");
    await assertDenied(skillWrite(intruder, uid, "handstand", 3));

    const signedOut = testEnv.unauthenticatedContext().firestore();
    await assertDenied(skillWrite(signedOut, uid, "handstand", 0));

    const saved = await getDoc(userDoc(owner, uid));
    assert.equal(saved.data().skills.handstand, 2);
  });

  test("a write cannot remove a skill, change two skills, or touch another field", async () => {
    const uid = "shape";
    const db = await createUser(uid);
    await assertSucceeds(skillWrite(db, uid, "l-sit", 1));
    await assertSucceeds(skillWrite(db, uid, "v-sit", 2));

    await assertDenied(
      updateDoc(userDoc(db, uid), {
        "skills.l-sit": deleteField(),
        updatedAt: serverTimestamp(),
      }),
    );
    await assertDenied(
      updateDoc(userDoc(db, uid), {
        "skills.l-sit": 3,
        "skills.v-sit": 3,
        updatedAt: serverTimestamp(),
      }),
    );
    await assertDenied(
      updateDoc(userDoc(db, uid), {
        "skills.l-sit": 3,
        email: "other@example.com",
        updatedAt: serverTimestamp(),
      }),
    );

    const saved = await getDoc(userDoc(db, uid));
    assert.equal(saved.data().skills["l-sit"], 1);
    assert.equal(saved.data().skills["v-sit"], 2);
    assert.equal(saved.data().email, "shape@example.com");
  });

  test("an older account with no skills map can save its first skill", async () => {
    const uid = "legacy";
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), "users", uid), {
        schemaVersion: 2,
        email: `${uid}@example.com`,
        authUID: uid,
        createdAt: new Date(),
        streak: { current: 0, longest: 0, lastLog: null },
        workout: 0,
        rest: 0,
      });
    });

    const db = dbFor(uid);
    await assertSucceeds(skillWrite(db, uid, "pull-up", 2));
    const saved = await getDoc(userDoc(db, uid));
    assert.equal(saved.data().skills["pull-up"], 2);
  });

  test("a full map at the size bound can change a skill, and one past it cannot", async () => {
    const skills = { push: null, pull: null };
    for (const skillId of skillIds) skills[skillId] = 0;
    let extra = 0;
    while (Object.keys(skills).length < 120) {
      skills[`legacy-${extra}`] = 1;
      extra += 1;
    }

    const atBound = "size-bound";
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), "users", atBound), {
        schemaVersion: 2,
        email: `${atBound}@example.com`,
        authUID: atBound,
        skills,
      });
    });
    const boundDb = dbFor(atBound);
    await assertSucceeds(skillWrite(boundDb, atBound, "victorian", 3));
    const saved = await getDoc(userDoc(boundDb, atBound));
    assert.equal(saved.data().skills.victorian, 3);

    const over = "size-over";
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), "users", over), {
        schemaVersion: 2,
        email: `${over}@example.com`,
        authUID: over,
        skills: { ...skills, "one-more": 1 },
      });
    });
    await assertDenied(skillWrite(dbFor(over), over, "victorian", 2));
  });

  test("streak and workout-log rules still accept their existing writes", async () => {
    const uid = "other-rules";
    const db = await createUser(uid);
    const today = utcDay();

    await assertSucceeds(
      updateDoc(userDoc(db, uid), {
        streak: { current: 1, longest: 1, lastLog: today },
        workout: 1,
        rest: 0,
      }),
    );

    const sections = {
      warmup: [],
      primary: [],
      secondary: [],
      volume: [],
    };
    await assertSucceeds(
      addDoc(collection(db, "users", uid, "workoutLogs"), {
        date: today,
        category: "push",
        sections,
        loggedAt: serverTimestamp(),
      }),
    );
    const logRef = await assertSucceeds(
      addDoc(collection(db, "users", uid, "workoutLogs"), {
        date: today,
        category: "push",
        setCount: 8,
        sections,
        loggedAt: serverTimestamp(),
      }),
    );
    await assertSucceeds(
      updateDoc(logRef, {
        category: "pull",
        setCount: 9,
        loggedAt: serverTimestamp(),
      }),
    );
    await assertDenied(
      updateDoc(logRef, {
        category: "legs",
      }),
    );
  });

  test("a logged day credits the streak and a later workout still counts", async () => {
    const uid = "day-log";
    const db = await createUser(uid);
    const today = utcDay();
    await assertSucceeds(
      updateDoc(userDoc(db, uid), {
        streak: { current: 1, longest: 1, lastLog: today, lastLogType: "day", restDays: [] },
        workout: 0,
        rest: 0,
      }),
    );
    await assertDenied(
      updateDoc(userDoc(db, uid), {
        streak: { current: 2, longest: 2, lastLog: today, lastLogType: "day", restDays: [] },
        workout: 0,
        rest: 0,
      }),
    );
    await assertSucceeds(
      updateDoc(userDoc(db, uid), {
        streak: { current: 1, longest: 1, lastLog: today, lastLogType: "workout", restDays: [] },
        workout: 1,
        rest: 0,
      }),
    );
  });

  test("workout duration is optional and can be edited within four hours", async () => {
    const uid = "duration-owner";
    const db = await createUser(uid);
    const logs = collection(db, "users", uid, "workoutLogs");
    const workout = {
      date: utcDay(),
      category: "push",
      setCount: 1,
      sections: { warmup: [], primary: [], secondary: [], volume: [] },
      loggedAt: serverTimestamp(),
    };
    for (const durationSec of [-1, 2.5, null, "60", 14401]) {
      await assertDenied(addDoc(logs, { ...workout, durationSec }));
    }
    const manual = await assertSucceeds(addDoc(logs, workout));
    const timed = await assertSucceeds(addDoc(logs, { ...workout, durationSec: 65 }));
    const edit = { category: "pull", loggedAt: serverTimestamp() };
    await assertSucceeds(updateDoc(timed, { ...edit, durationSec: 120 }));
    await assertSucceeds(updateDoc(manual, { ...edit, durationSec: 65 }));
    await assertDenied(updateDoc(timed, { ...edit, durationSec: 14401 }));
    await assertSucceeds(updateDoc(timed, { ...edit, durationSec: deleteField() }));
    assert.equal((await getDoc(timed)).data().durationSec, undefined);
    assert.equal((await getDoc(manual)).data().durationSec, 65);
  });

  test("workout dates allow a year of backfill and reject the far future", async () => {
    const uid = "date-owner";
    const db = await createUser(uid);
    const logs = collection(db, "users", uid, "workoutLogs");
    const workout = {
      category: "push",
      setCount: 1,
      sections: { warmup: [], primary: [], secondary: [], volume: [] },
      loggedAt: serverTimestamp(),
    };
    const shift = (days) => {
      const date = new Date();
      date.setUTCDate(date.getUTCDate() + days);
      return date.toISOString().slice(0, 10);
    };
    await assertSucceeds(addDoc(logs, { ...workout, date: shift(-30) }));
    await assertDenied(addDoc(logs, { ...workout, date: shift(-400) }));
    await assertDenied(addDoc(logs, { ...workout, date: shift(10) }));
  });

  test("a legacy workout log without setCount can be saved and edited", async () => {
    const uid = "legacy-log";
    const db = await createUser(uid);
    const logs = collection(db, "users", uid, "workoutLogs");
    const sections = { warmup: [], primary: [], secondary: [], volume: [] };
    const legacy = {
      date: utcDay(),
      category: "push",
      sections,
      loggedAt: serverTimestamp(),
    };
    const created = await assertSucceeds(addDoc(logs, legacy));
    await assertSucceeds(updateDoc(created, {
      category: "pull",
      loggedAt: serverTimestamp(),
    }));
    await assertDenied(addDoc(logs, { ...legacy, setCount: -1 }));
    await assertDenied(addDoc(logs, { ...legacy, setCount: 41 }));
    await assertDenied(addDoc(logs, { ...legacy, setCount: 1.5 }));
    await assertSucceeds(addDoc(logs, { ...legacy, setCount: 0 }));
    await assertSucceeds(addDoc(logs, { ...legacy, setCount: 40 }));
  });

  test("an owner can edit a workout older than a year", async () => {
    const uid = "old-log";
    const db = await createUser(uid);
    const date = new Date();
    date.setUTCDate(date.getUTCDate() - 400);
    const oldDate = date.toISOString().slice(0, 10);
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), "users", uid, "workoutLogs", "old"), {
        date: oldDate,
        category: "push",
        sections: { warmup: [], primary: [], secondary: [], volume: [] },
        loggedAt: new Date(),
      });
    });
    await assertSucceeds(updateDoc(doc(db, "users", uid, "workoutLogs", "old"), {
      date: oldDate,
      category: "legs",
      loggedAt: serverTimestamp(),
    }));
    const saved = await getDoc(doc(db, "users", uid, "workoutLogs", "old"));
    assert.equal(saved.data().category, "legs");
    assert.equal(saved.data().date, oldDate);
  });

  test("a handle is readable by its owner and only one reservation can be held", async () => {
    const uid = "name-owner";
    const db = await createUser(uid);
    const other = dbFor("name-other");
    await assertSucceeds(getDoc(doc(db, "usernames", "free-handle")));
    await assertDenied(setDoc(doc(db, "usernames", "ada"), { uid, username: "Ada" }));
    await assertSucceeds(updateDoc(userDoc(db, uid), { username: "Ada", usernameLower: "ada" }));
    await assertSucceeds(setDoc(doc(db, "usernames", "ada"), { uid, username: "Ada" }));
    await assertSucceeds(getDoc(doc(db, "usernames", "ada")));
    await assertDenied(getDoc(doc(other, "usernames", "ada")));
    await assertDenied(getDocs(collection(db, "usernames")));

    await assertDenied(updateDoc(userDoc(db, uid), { username: "Bea", usernameLower: "bea" }));
    await assertSucceeds(deleteDoc(doc(db, "usernames", "ada")));
    await assertSucceeds(updateDoc(userDoc(db, uid), { username: "Bea", usernameLower: "bea" }));
    await assertSucceeds(setDoc(doc(db, "usernames", "bea"), { uid, username: "Bea" }));
    await assertDenied(setDoc(doc(db, "usernames", "ada"), { uid, username: "Ada" }));

    await assertSucceeds(runTransaction(db, async (transaction) => {
      transaction.delete(doc(db, "usernames", "bea"));
      transaction.update(userDoc(db, uid), { username: "Cleo", usernameLower: "cleo" });
    }));
    await assertSucceeds(setDoc(doc(db, "usernames", "cleo"), { uid, username: "Cleo" }));
  });

  test("a stale username reservation can be replaced without deleting it", async () => {
    const uid = "stale-name";
    const db = await createUser(uid);
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const root = context.firestore();
      await updateDoc(doc(root, "users", uid), {
        username: "Ethan",
        usernameLower: "ethan",
      });
      await setDoc(doc(root, "usernames", "ethan"), { uid: "someone-else", username: "Ethan" });
    });
    await assertDenied(deleteDoc(doc(db, "usernames", "ethan")));
    await assertSucceeds(updateDoc(userDoc(db, uid), {
      username: "Nova",
      usernameLower: "nova",
    }));
    await assertSucceeds(setDoc(doc(db, "usernames", "nova"), { uid, username: "Nova" }));
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const reserved = await getDoc(doc(context.firestore(), "usernames", "ethan"));
      assert.equal(reserved.data().uid, "someone-else");
    });
    const profile = await getDoc(userDoc(db, uid));
    assert.equal(profile.data().username, "Nova");
    assert.equal(profile.data().usernameLower, "nova");
  });

  test("a profile picture is a short preset id and nothing else changes with it", async () => {
    const uid = "avatar-owner";
    const db = await createUser(uid);
    const other = dbFor("avatar-other");

    await assertSucceeds(setDoc(userDoc(db, uid), { avatarId: "handstand" }, { merge: true }));
    await assertSucceeds(setDoc(userDoc(db, uid), { avatarId: "initials" }, { merge: true }));
    await assertSucceeds(setDoc(userDoc(db, uid), { avatarId: "" }, { merge: true }));
    await assertSucceeds(updateDoc(userDoc(db, uid), { avatarId: "pistol-squat" }));

    await assertDenied(updateDoc(userDoc(db, uid), { avatarId: "not-a-preset" }));
    await assertDenied(updateDoc(userDoc(db, uid), { avatarId: "gold" }));
    await assertDenied(updateDoc(userDoc(db, uid), { avatarId: "manna" }));
    await assertDenied(updateDoc(userDoc(db, uid), { avatarId: "bronze" }));
    await assertDenied(updateDoc(userDoc(db, uid), { avatarId: "a".repeat(33) }));
    await assertDenied(updateDoc(userDoc(db, uid), { avatarId: 4 }));
    await assertDenied(updateDoc(userDoc(db, uid), {
      avatarId: "push-up",
      email: "other@example.com",
    }));
    await assertDenied(updateDoc(userDoc(other, uid), { avatarId: "push-up" }));

    const saved = await getDoc(userDoc(db, uid));
    assert.equal(saved.data().avatarId, "pistol-squat");
    assert.equal(saved.data().email, `${uid}@example.com`);
  });

  test("a deleting profile cannot change skills and the tombstone is private", async () => {
    const uid = "deleting-owner";
    const db = await createUser(uid);
    const other = dbFor("deleting-other");
    await assertSucceeds(updateDoc(userDoc(db, uid), { deleting: true }));
    await assertDenied(skillWrite(db, uid, "dip", 1));
    await assertSucceeds(setDoc(doc(db, "deletions", uid), { deleting: true }));
    await assertSucceeds(getDoc(doc(db, "deletions", uid)));
    await assertDenied(getDoc(doc(other, "deletions", uid)));
    await assertDenied(setDoc(doc(other, "deletions", uid), { deleting: true }));
    await assertSucceeds(deleteDoc(userDoc(db, uid)));
  });

});

function zeroStats() {
  return {
    startDay: "2026-12-03",
    days: Array(14).fill(0),
    seconds: Array(14).fill(0),
    sets: Array(14).fill(0),
    workouts: Array(14).fill(0),
  };
}

function memberBody(uid, username, role, ownerUid, avatarId, inviteCode) {
  const body = {
    uid,
    username,
    role,
    ownerUid: ownerUid || uid,
    joinedAt: serverTimestamp(),
    streak: { current: 0, lastLog: null, lastLogType: null },
    rp: 0,
    totalRP: 0,
    rank: "unranked",
    stats: zeroStats(),
    skillsMastered: 0,
    skillsUnlocked: 0,
    syncedAt: serverTimestamp(),
  };
  if (avatarId !== undefined) body.avatarId = avatarId;
  if (inviteCode) body.inviteCode = inviteCode;
  return body;
}

function joinCrew(db, squadId, uid, username, ownerUid, inviteCode, memberCount = 2) {
  return runTransaction(db, async (transaction) => {
    transaction.set(
      doc(db, "squads", squadId, "members", uid),
      memberBody(uid, username, "member", ownerUid, undefined, inviteCode),
    );
    transaction.set(doc(db, "users", uid, "private", "squad"), {
      squadId,
      role: "member",
      joinedAt: serverTimestamp(),
    });
    transaction.update(doc(db, "squads", squadId), {
      memberCount,
      [`memberUids.${uid}`]: true,
      updatedAt: serverTimestamp(),
    });
  });
}

async function claimName(db, uid, username) {
  const handle = username.toLowerCase();
  await assertSucceeds(updateDoc(userDoc(db, uid), {
    username,
    usernameLower: handle,
  }));
  await assertSucceeds(setDoc(doc(db, "usernames", handle), { uid, username }));
}

function squadCreate(db, uid, squadId, code, username, avatarId) {
  return runTransaction(db, async (transaction) => {
    transaction.set(doc(db, "squads", squadId), {
      name: "morning crew",
      ownerUid: uid,
      memberCount: 1,
      maxMembers: 10,
      inviteCode: code,
      deleted: false,
      memberUids: { [uid]: true },
      removedUid: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    transaction.set(
      doc(db, "squads", squadId, "members", uid),
      memberBody(uid, username, "owner", uid, avatarId),
    );
    transaction.set(doc(db, "users", uid, "private", "squad"), {
      squadId,
      role: "owner",
      joinedAt: serverTimestamp(),
    });
    transaction.set(doc(db, "squadInvites", code), {
      squadId,
      squadName: "morning crew",
      createdBy: uid,
      createdAt: serverTimestamp(),
      active: true,
    });
  });
}

describe("squad rules", { concurrency: 1 }, () => {
  test("an owner can create a squad and strangers cannot list or read members", async () => {
    const uid = "squad-owner";
    const db = await createUser(uid);
    await claimName(db, uid, "Ada");
    const other = dbFor("squad-stranger");
    const anon = testEnv.unauthenticatedContext().firestore();

    await assertSucceeds(squadCreate(db, uid, "crew-ada", "crewada1", "Ada"));
    await assertDenied(getDocs(collection(db, "squads")));
    await assertDenied(getDocs(collection(db, "squadInvites")));
    await assertDenied(getDoc(doc(anon, "squadInvites", "crewada1")));
    await assertDenied(getDoc(doc(other, "squads", "crew-ada", "members", uid)));
    await assertDenied(getDoc(doc(other, "users", uid, "private", "squad")));
    await assertSucceeds(getDoc(doc(other, "squadInvites", "crewada1")));
    await assertDenied(getDoc(doc(other, "squads", "crew-ada")));
    await assertSucceeds(getDoc(doc(db, "squads", "crew-ada")));

    await assertDenied(squadCreate(db, uid, "crew-ada-2", "crewada2", "Ada"));
  });

  test("a new member stores a preset picture and not a free-form one", async () => {
    const uid = "squad-picture";
    const db = await createUser(uid);
    await claimName(db, uid, "Pict");
    await assertSucceeds(squadCreate(db, uid, "crew-pict", "pictcode", "Pict", "handstand"));
    const member = await getDoc(doc(db, "squads", "crew-pict", "members", uid));
    assert.equal(member.data().avatarId, "handstand");

    const bad = "squad-picture-bad";
    const badDb = await createUser(bad);
    await claimName(badDb, bad, "Nope");
    await assertDenied(squadCreate(badDb, bad, "crew-bad", "badcode1", "Nope", "not-a-preset"));
    await assertDenied(squadCreate(badDb, bad, "crew-long", "longcode", "Nope", "a".repeat(33)));
  });

  test("a second person can join, then not blow past 10", async () => {
    const owner = "squad-host";
    const guest = "squad-guest";
    const ownerDb = await createUser(owner);
    const guestDb = await createUser(guest);
    await claimName(ownerDb, owner, "Host");
    await claimName(guestDb, guest, "Bea");
    await assertSucceeds(squadCreate(ownerDb, owner, "crew-host", "hostcode", "Host"));

    await assertDenied(joinCrew(guestDb, "crew-host", guest, "Bea", owner, "wrongcod"));
    await assertDenied(runTransaction(guestDb, async (transaction) => {
      transaction.set(
        doc(guestDb, "squads", "crew-host", "members", guest),
        memberBody(guest, "Bea", "member", owner),
      );
      transaction.set(doc(guestDb, "users", guest, "private", "squad"), {
        squadId: "crew-host",
        role: "member",
        joinedAt: serverTimestamp(),
      });
      transaction.update(doc(guestDb, "squads", "crew-host"), {
        memberCount: 2,
        memberUids: { [owner]: true, [guest]: true },
        updatedAt: serverTimestamp(),
      });
    }));
    await assertSucceeds(joinCrew(guestDb, "crew-host", guest, "Bea", owner, "hostcode"));

    const member = await getDoc(doc(guestDb, "squads", "crew-host", "members", owner));
    assert.equal(member.data().username, "Host");

    await testEnv.withSecurityRulesDisabled(async (context) => {
      const ids = { [owner]: true, [guest]: true };
      for (let index = 0; index < 8; index += 1) ids[`fill${index}`] = true;
      await updateDoc(doc(context.firestore(), "squads", "crew-host"), {
        memberCount: 10,
        memberUids: ids,
      });
    });

    const extra = "squad-extra";
    const extraDb = await createUser(extra);
    await claimName(extraDb, extra, "Cyra");
    await assertDenied(runTransaction(extraDb, async (transaction) => {
      transaction.set(
        doc(extraDb, "squads", "crew-host", "members", extra),
        memberBody(extra, "Cyra", "member", owner, undefined, "hostcode"),
      );
      transaction.set(doc(extraDb, "users", extra, "private", "squad"), {
        squadId: "crew-host",
        role: "member",
        joinedAt: serverTimestamp(),
      });
      transaction.update(doc(extraDb, "squads", "crew-host"), {
        memberCount: 11,
        memberUids: { [extra]: true },
        updatedAt: serverTimestamp(),
      });
    }));
  });

  test("summaries stay inside the day caps and only the member writes them", async () => {
    const uid = "squad-stats";
    const db = await createUser(uid);
    await claimName(db, uid, "Stat");
    await assertSucceeds(squadCreate(db, uid, "crew-stat", "statcode", "Stat"));
    const member = doc(db, "squads", "crew-stat", "members", uid);
    const stats = zeroStats();
    stats.days[13] = 1;
    stats.workouts[13] = 1;
    stats.seconds[13] = 1800;
    stats.sets[13] = 12;
    await assertDenied(updateDoc(member, {
      username: "Stat",
      streak: { current: 2, lastLog: "2026-12-16", lastLogType: "workout" },
      rp: 40,
      totalRP: 40,
      rank: "bronze",
      stats,
      skillsMastered: 1,
      skillsUnlocked: 2,
      syncedAt: serverTimestamp(),
    }));
    await assertSucceeds(updateDoc(member, {
      username: "Stat",
      syncedAt: serverTimestamp(),
    }));

    const tooLong = zeroStats();
    tooLong.seconds[0] = 28801;
    tooLong.days[0] = 1;
    tooLong.workouts[0] = 1;
    await assertDenied(updateDoc(member, {
      stats: tooLong,
      syncedAt: serverTimestamp(),
    }));

    const other = dbFor("squad-stats-other");
    await assertDenied(updateDoc(doc(other, "squads", "crew-stat", "members", uid), {
      rp: 1000,
      rank: "ethereal",
      syncedAt: serverTimestamp(),
    }));
    await assertDenied(updateDoc(member, {
      totalRP: 1001,
      syncedAt: serverTimestamp(),
    }));

    await assertSucceeds(updateDoc(member, {
      avatarId: "l-sit",
      syncedAt: serverTimestamp(),
    }));
    await assertSucceeds(updateDoc(member, {
      avatarId: "initials",
      syncedAt: serverTimestamp(),
    }));
    await assertSucceeds(updateDoc(member, {
      avatarId: "",
      syncedAt: serverTimestamp(),
    }));
    await assertDenied(updateDoc(member, {
      avatarId: "not-a-preset",
      syncedAt: serverTimestamp(),
    }));
    await assertDenied(updateDoc(member, {
      avatarId: "a".repeat(33),
      syncedAt: serverTimestamp(),
    }));
    const pictured = await getDoc(member);
    assert.equal(pictured.data().avatarId, "");
  });

  test("the owner can remove, transfer, reset the invite, and delete", async () => {
    const owner = "squad-boss";
    const guest = "squad-mate";
    const ownerDb = await createUser(owner);
    const guestDb = await createUser(guest);
    await claimName(ownerDb, owner, "Boss");
    await claimName(guestDb, guest, "Mate");
    await assertSucceeds(squadCreate(ownerDb, owner, "crew-boss", "bosscode", "Boss"));
    await assertSucceeds(joinCrew(guestDb, "crew-boss", guest, "Mate", owner, "bosscode"));

    await assertDenied(runTransaction(ownerDb, async (transaction) => {
      const squad = await transaction.get(doc(ownerDb, "squads", "crew-boss"));
      const memberUids = { ...squad.data().memberUids };
      delete memberUids[owner];
      transaction.update(doc(ownerDb, "squads", "crew-boss"), {
        memberCount: squad.data().memberCount - 1,
        memberUids,
        removedUid: owner,
        updatedAt: serverTimestamp(),
      });
      transaction.delete(doc(ownerDb, "squads", "crew-boss", "members", owner));
      transaction.delete(doc(ownerDb, "users", owner, "private", "squad"));
    }));

    await assertSucceeds(runTransaction(ownerDb, async (transaction) => {
      const squad = await transaction.get(doc(ownerDb, "squads", "crew-boss"));
      const memberUids = { ...squad.data().memberUids };
      delete memberUids[guest];
      transaction.update(doc(ownerDb, "squads", "crew-boss"), {
        memberCount: squad.data().memberCount - 1,
        memberUids,
        removedUid: guest,
        updatedAt: serverTimestamp(),
      });
      transaction.delete(doc(ownerDb, "squads", "crew-boss", "members", guest));
    }));
    await assertSucceeds(deleteDoc(doc(guestDb, "users", guest, "private", "squad")));
    await assertDenied(getDoc(doc(guestDb, "squads", "crew-boss", "members", owner)));

    await assertDenied(getDoc(doc(guestDb, "squads", "crew-boss")));
    await assertSucceeds(joinCrew(guestDb, "crew-boss", guest, "Mate", owner, "bosscode"));

    await assertSucceeds(runTransaction(ownerDb, async (transaction) => {
      transaction.update(doc(ownerDb, "squads", "crew-boss"), {
        ownerUid: guest,
        updatedAt: serverTimestamp(),
      });
      transaction.update(doc(ownerDb, "squads", "crew-boss", "members", owner), {
        role: "member",
        ownerUid: guest,
      });
      transaction.update(doc(ownerDb, "squads", "crew-boss", "members", guest), {
        role: "owner",
        ownerUid: guest,
      });
      transaction.update(doc(ownerDb, "users", owner, "private", "squad"), { role: "member" });
    }));

    await assertSucceeds(runTransaction(guestDb, async (transaction) => {
      transaction.update(doc(guestDb, "squads", "crew-boss"), {
        inviteCode: "newcode1",
        updatedAt: serverTimestamp(),
      });
      transaction.set(doc(guestDb, "squadInvites", "newcode1"), {
        squadId: "crew-boss",
        squadName: "morning crew",
        createdBy: guest,
        createdAt: serverTimestamp(),
        active: true,
      });
      transaction.delete(doc(guestDb, "squadInvites", "bosscode"));
    }));
    const retired = await getDoc(doc(ownerDb, "squadInvites", "bosscode"));
    assert.equal(retired.exists(), false);

    await assertSucceeds(runTransaction(ownerDb, async (transaction) => {
      const squad = await transaction.get(doc(ownerDb, "squads", "crew-boss"));
      const memberUids = { ...squad.data().memberUids };
      delete memberUids[owner];
      transaction.update(doc(ownerDb, "squads", "crew-boss"), {
        memberCount: squad.data().memberCount - 1,
        memberUids,
        removedUid: owner,
        updatedAt: serverTimestamp(),
      });
      transaction.delete(doc(ownerDb, "squads", "crew-boss", "members", owner));
    }));
    await assertSucceeds(deleteDoc(doc(ownerDb, "users", owner, "private", "squad")));

    await assertSucceeds(runTransaction(guestDb, async (transaction) => {
      transaction.update(doc(guestDb, "squads", "crew-boss"), {
        name: "evening crew",
        updatedAt: serverTimestamp(),
      });
      transaction.update(doc(guestDb, "squadInvites", "newcode1"), {
        squadName: "evening crew",
      });
    }));

    await assertSucceeds(runTransaction(guestDb, async (transaction) => {
      transaction.update(doc(guestDb, "squads", "crew-boss"), {
        deleted: true,
        memberCount: 0,
        memberUids: {},
        removedUid: guest,
        updatedAt: serverTimestamp(),
      });
      transaction.delete(doc(guestDb, "squads", "crew-boss", "members", guest));
      transaction.delete(doc(guestDb, "squadInvites", "newcode1"));
    }));
    await assertSucceeds(deleteDoc(doc(guestDb, "users", guest, "private", "squad")));
    await assertDenied(getDoc(doc(guestDb, "squads", "crew-boss")));
  });

  test("a reset invite cannot be used to join, and the current invite can", async () => {
    const owner = "squad-reset";
    const late = "squad-reset-late";
    const ownerDb = await createUser(owner);
    const lateDb = await createUser(late);
    await claimName(ownerDb, owner, "Reset");
    await claimName(lateDb, late, "Late");
    await assertSucceeds(squadCreate(ownerDb, owner, "crew-reset", "resetold", "Reset"));
    await assertSucceeds(runTransaction(ownerDb, async (transaction) => {
      transaction.update(doc(ownerDb, "squads", "crew-reset"), {
        inviteCode: "resetnew",
        updatedAt: serverTimestamp(),
      });
      transaction.set(doc(ownerDb, "squadInvites", "resetnew"), {
        squadId: "crew-reset",
        squadName: "morning crew",
        createdBy: owner,
        createdAt: serverTimestamp(),
        active: true,
      });
      transaction.delete(doc(ownerDb, "squadInvites", "resetold"));
    }));
    await assertDenied(joinCrew(lateDb, "crew-reset", late, "Late", owner, "resetold"));
    await assertDenied(getDoc(doc(lateDb, "squads", "crew-reset")));
    await assertSucceeds(joinCrew(lateDb, "crew-reset", late, "Late", owner, "resetnew"));
    await assertSucceeds(getDoc(doc(lateDb, "squads", "crew-reset")));
  });
});

describe("release recovery", { concurrency: 1 }, () => {
  test("manual logs derive their set count and server timestamp", async () => {
    const uid = "manual-log";
    const db = await createUser(uid);
    const record = workoutRecord({
      date: utcDay(),
      category: "push",
      sections: {
        warmup: [], primary: [{ name: "Dip", sets: "2", efforts: ["3", "5"] }],
        secondary: [], volume: [],
      },
      setCount: 300,
    });
    assert.equal(record.setCount, 2);
    await assertSucceeds(addDoc(collection(db, "users", uid, "workoutLogs"), record));
  });

  test("overlapping session saves and reloads keep one log and preserve later edits", async () => {
    const uid = "session-retry";
    const db = await createUser(uid);
    const session = {
      ownerUid: uid,
      sessionId: "a".repeat(32),
      phase: "summary",
      startedAt: Date.now() - 5000,
      finishedAt: Date.now(),
      category: "push",
      exercises: [{ section: "primary", name: "Dip", notes: "", efforts: ["6"] }],
    };
    const logs = collection(db, "users", uid, "workoutLogs");
    await assert.rejects(persistSession(db, "other", session), /Invalid workout/);
    await Promise.all([persistSession(db, uid, session), persistSession(db, uid, session)]);
    const snap = await getDocs(logs);
    assert.equal(snap.size, 1);
    assert.equal(snap.docs[0].id, session.sessionId);
    assert.equal(snap.docs[0].data().setCount, 1);
    await updateDoc(snap.docs[0].ref, { category: "legs", loggedAt: serverTimestamp() });
    await persistSession(db, uid, session);
    assert.equal((await getDoc(snap.docs[0].ref)).data().category, "legs");

    // The earlier log has the lexicographically larger ID.
    await persistSession(db, uid, { ...session, sessionId: "1".repeat(32) });
    assert.equal((await getDocs(latestWorkoutQuery(logs))).docs[0].id, "1".repeat(32));
  });

  test("deletion resumes after the profile is removed and the sign-in still exists", async () => {
    const uid = "resuming-delete";
    const db = await createUser(uid);
    await markAccountDeleting(db, uid);
    assert.equal((await getDoc(userDoc(db, uid))).data().deleting, true);
    await markAccountDeleting(db, uid);
    await deleteDoc(userDoc(db, uid));
    await markAccountDeleting(db, uid);
    await deleteDoc(userDoc(db, uid));
    assert.equal((await getDoc(userDoc(db, uid))).exists(), false);
    assert.equal((await getDoc(doc(db, "deletions", uid))).data().deleting, true);
  });

  test("removed members can clear stale squad pointers without accessing the roster", async () => {
    const uid = "stale-member";
    const db = await createUser(uid);
    const pointer = doc(db, "users", uid, "private", "squad");
    await setDoc(pointer, { role: "member", squadId: "previous", joinedAt: serverTimestamp() });
    await assert.rejects(clearStalePointer(db, uid, "different"), /Squad changed/);
    assert.equal(await clearStalePointer(db, uid, "previous"), true);
    assert.equal((await getDoc(pointer)).exists(), false);
  });
});

test("month pages reach 121 same-day workouts once and keep older logs separate", async () => {
  const uid = "month-pages";
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    const batch = writeBatch(db);
    for (let i = 0; i < 122; i++) {
      batch.set(doc(db, "users", uid, "workoutLogs", String(i)), {
        date: i === 121 ? "2026-01-31" : "2026-02-01", loggedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  });
  const ref = collection(dbFor(uid), "users", uid, "workoutLogs");
  const ids = new Set();
  let cursor = null;
  for (const size of [20, 20, 20, 20, 20, 20, 1]) {
    const page = await workoutPage(ref, "2026-02-01", "2026-02-28", cursor);
    assert.equal(page.logs.length, size);
    for (const row of page.logs) ids.add(row.id);
    cursor = page.nextCursor;
  }
  assert.equal(cursor, null);
  assert.equal(ids.size, 121);
  assert.ok(!ids.has("121"));
  const archive = await workoutPage(ref, null, "2026-02-01");
  assert.deepEqual(archive.logs.map(row => row.id), ["121"]);
});
