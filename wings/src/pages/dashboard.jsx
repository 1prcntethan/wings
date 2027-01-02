import { useSessionDraft } from "../utilites/useSessionDraft.js";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useAuth } from "../config/auth-context.jsx";
import {
  buildStreakUpdate,
  displayedStreak,
  formatDate,
  getFitnessDateObject,
  ensureUserDoc,
  deletionPending,
  getLatestWorkoutLog,
  getUserDoc,
  getWorkoutStats,
  logWorkout,
} from "../config/firestore.js";
import { isMissingIndexError, MISSING_INDEX_MESSAGE } from "../utilites/indexerror.js";
import { reportError } from "../config/sentry.js";
import { skillRP, skillRPDenominator } from "../utilites/skilltorp.js";
import { inProgressReached } from "../utilites/skillgroups.js";
import { weekDots } from "../utilites/streakweek.js";
import { normalizeWorkoutLog } from "../utilites/livesession.js";
import { loadDesignPreview } from "../utilites/designpreview.js";
import { readPendingSquadCode } from "../config/squads.js";
import { SquadCard } from "../components/squadcard.jsx";
import { Avatar } from "../components/Avatar.jsx";
import {
  formatLogDateCompact,
  formatTrainedTime,
  formatWorkoutDurationLabel,
  logExerciseRows,
  monthBounds,
  monthLabel,
  summarizeLogs,
} from "../utilites/workoutstats.js";
import { UnverifiedNotice } from "../components/unverified.jsx";
import "./dashboard.css";
import "../components/trainingpanels.css";
import { TrainingIcon } from "../components/trainingicons";
import { Drawing } from "../utilites/drawings/drawing";
import { loadSkillImage } from "../utilites/skillImage";

const GUIDES = [
  { title: "Gym vs Calisthenics", to: "/training/gymvscalisthenics" },
  { title: "Full-body vs Split", to: "/training/fullbodyvssplit" },
  { title: "Rest & Recovery", to: "/training/restandrecovery" },
  { title: "General Nutrition", to: "/training/generalnutrition" },
];

function describeRank(totalRP) {
  if (totalRP >= 920) {
    return { name: "ethereal", min: 920, max: 920, next: "", until: null };
  }
  if (totalRP >= 800) {
    return { name: "ascendant", min: 800, max: 920, next: "ethereal", until: 920 - totalRP };
  }
  if (totalRP >= 630) {
    return { name: "diamond", min: 630, max: 800, next: "ascendant", until: 800 - totalRP };
  }
  if (totalRP >= 430) {
    return { name: "platinum", min: 430, max: 630, next: "diamond", until: 630 - totalRP };
  }
  if (totalRP >= 260) {
    return { name: "gold", min: 260, max: 430, next: "platinum", until: 430 - totalRP };
  }
  if (totalRP >= 120) {
    return { name: "silver", min: 120, max: 260, next: "gold", until: 260 - totalRP };
  }
  if (totalRP > 0) {
    return { name: "bronze", min: 0, max: 120, next: "silver", until: 120 - totalRP };
  }
  return { name: "unranked", min: 0, max: 1, next: "bronze", until: 1 };
}

function rankArt(totalRP) {
  if (totalRP >= 920) return { src: "ethereal.svg", alt: "Ethereal rank" };
  if (totalRP >= 800) return { src: "ascended.svg", alt: "Ascendant rank" };
  if (totalRP >= 630) return { src: "diamond.svg", alt: "Diamond rank" };
  if (totalRP >= 430) return { src: "platinum.svg", alt: "Platinum rank" };
  if (totalRP >= 260) return { src: "gold.svg", alt: "Gold rank" };
  if (totalRP >= 120) return { src: "silver.svg", alt: "Silver rank" };
  if (totalRP > 0) return { src: "bronze.svg", alt: "Bronze rank" };
  return null;
}

function skillPointsOf(userSkills) {
  let rankSum = 0;
  for (const [skillName, progress] of Object.entries(userSkills || {})) {
    if (typeof progress !== "number") continue;
    const basePoints = skillRP.get(skillName) ?? 0;
    if (!basePoints) continue;
    rankSum += basePoints * (progress / 3);
  }
  return rankSum;
}

function headingDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

export function Dashboard() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [userSkills, setUserSkills] = useState(null);
  const [workoutCounter, setWorkoutCounter] = useState(0);
  const [restCounter, setRestCounter] = useState(0);
  const [streak, setStreak] = useState({ current: 0, longest: 0, lastLog: null });
  const [username, setUsername] = useState("");
  const [avatarId, setAvatarId] = useState("");
  const [latest, setLatest] = useState(null);
  const [monthStats, setMonthStats] = useState(null);
  const [statsNote, setStatsNote] = useState("");
  const [monthName, setMonthName] = useState("");
  const draft = useSessionDraft(currentUser?.uid);
  const [status, setStatus] = useState("loading");
  const [loadError, setLoadError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [logging, setLogging] = useState(false);
  const [logError, setLogError] = useState(null);
  const [restDays, setRestDays] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    const pendingCode = readPendingSquadCode();
    if (!pendingCode) return;
    navigate(`/squad/join/${pendingCode}`, { replace: true });
  }, [currentUser, navigate]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setStatus("loading");
      setLoadError(null);
      const preview = await loadDesignPreview();
      if (cancelled) return;
      if (preview) {
        const today = getFitnessDateObject();
        const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
        const logs = preview.previewWorkoutLogs(today);
        const bounds = monthBounds(today.getFullYear(), today.getMonth());
        setUsername("Ethan");
        setAvatarId("handstand");
        setUserSkills(preview.previewSkills);
        setStreak({ current: 12, longest: 31, lastLog: formatDate(yesterday) });
        setRestDays([formatDate(yesterday)]);
        setWorkoutCounter(48);
        setRestCounter(10);
        setLatest(logs[0]);
        setMonthStats(
          summarizeLogs(logs.filter((log) => log.date >= bounds.start && log.date <= bounds.end)),
        );
        setStatsNote("");
        setMonthName(monthLabel(today));
        setStatus("ready");
        return;
      }

      if (!currentUser) return;
      const today = getFitnessDateObject();
      try {
        await ensureUserDoc(currentUser);
        const [data, log, statsResult] = await Promise.all([
          getUserDoc(currentUser.uid),
          getLatestWorkoutLog(currentUser.uid),
          getWorkoutStats(currentUser.uid, { kind: "month" }, today).then(
            (stats) => ({ ok: true, stats }),
            (error) => ({ ok: false, error }),
          ),
        ]);
        if (cancelled) return;
        if (data?.deleting || (!data && await deletionPending(currentUser.uid))) {
          if (!cancelled) navigate("/settings", { replace: true });
          return;
        }
        if (!data) {
          setLoadError("Couldn't load your progress.");
          setStatus("error");
          return;
        }
        setUserSkills(data.skills ?? {});
        setStreak(data.streak || { current: 0, longest: 0, lastLog: null });
        setRestDays(Array.isArray(data.streak?.restDays) ? data.streak.restDays : []);
        setWorkoutCounter(Number(data.workout) || 0);
        setRestCounter(Number(data.rest) || 0);
        setUsername(typeof data.username === "string" ? data.username : "");
        setAvatarId(typeof data.avatarId === "string" ? data.avatarId : "");
        setLatest(log ? normalizeWorkoutLog(log) : null);
        if (statsResult.ok) {
          setMonthStats(statsResult.stats);
          setStatsNote("");
        } else {
          reportError(statsResult.error, { where: "dashboard-stats" });
          setMonthStats(null);
          setStatsNote(
            isMissingIndexError(statsResult.error)
              ? MISSING_INDEX_MESSAGE
              : "Couldn't load this month's stats. Your progress is still saved.",
          );
        }
        setMonthName(monthLabel(today));
        setStatus("ready");
      } catch (error) {
        reportError(error, { where: "dashboard" });
        if (cancelled) return;
        setLoadError("Couldn't load your progress.");
        setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [currentUser, navigate, retryCount]);

  async function handleRest() {
    if (status !== "ready" || loggedToday || logging) return;
    const previous = { streak, workout: workoutCounter, rest: restCounter };
    const predicted = buildStreakUpdate(previous, "rest");
    if (!predicted) return;

    const restDay = formatDate(getFitnessDateObject());
    setLogError(null);
    setLogging(true);
    setStreak(predicted.streak);
    setWorkoutCounter(predicted.workout);
    setRestCounter(predicted.rest);
    setRestDays((days) => (days.includes(restDay) ? days : [...days, restDay]));
    try {
      const result = await logWorkout(currentUser.uid, "rest");
      if (!result) {
        setStreak(previous.streak);
        setWorkoutCounter(previous.workout);
        setRestCounter(previous.rest);
        setRestDays((days) => days.filter((day) => day !== restDay));
        setLogError("Already logged today.");
        return;
      }
      setStreak(result.streak);
      setWorkoutCounter(result.workout);
      setRestCounter(result.rest);
      setRestDays(Array.isArray(result.streak?.restDays) ? result.streak.restDays : [restDay]);
    } catch {
      setStreak(previous.streak);
      setWorkoutCounter(previous.workout);
      setRestCounter(previous.rest);
      setRestDays((days) => days.filter((day) => day !== restDay));
      setLogError("Couldn't save that log. Try again.");
    } finally {
      setLogging(false);
    }
  }

  async function handleLogDay() {
    if (status !== "ready" || loggedToday || logging) return;
    const previous = { streak, workout: workoutCounter, rest: restCounter };
    const predicted = buildStreakUpdate(previous, "day");
    if (!predicted) return;

    setLogError(null);
    setLogging(true);
    setStreak(predicted.streak);
    try {
      const result = await logWorkout(currentUser.uid, "day");
      if (!result) {
        setStreak(previous.streak);
        setLogError("Already logged today.");
        return;
      }
      setStreak(result.streak);
      setWorkoutCounter(result.workout);
      setRestCounter(result.rest);
    } catch {
      setStreak(previous.streak);
      setLogError("Couldn't save that day. Try again.");
    } finally {
      setLogging(false);
    }
  }

  function startSession() {
    if (draft) {
      navigate("/workoutlog/session");
      return;
    }
    navigate("/workoutlog/session", { state: { ownerUid: currentUser?.uid, fresh: true } });
  }

  function repeatWorkout() {
    if (!latest || draft) {
      navigate("/workoutlog/session");
      return;
    }
    navigate("/workoutlog/session", { state: { ownerUid: currentUser?.uid, fresh: true, log: latest } });
  }

  const today = formatDate(getFitnessDateObject());
  const visibleStreak = displayedStreak(streak);
  const loggedToday = streak.lastLog === today;
  const skillPoints = skillPointsOf(userSkills);
  const totalSkillRP = Math.round((skillPoints / skillRPDenominator) * 750);
  const totalStreakRP = Math.round(Math.sqrt(visibleStreak / 365) * 250);
  const totalRP = totalSkillRP + totalStreakRP;
  const rank = describeRank(totalRP);
  const art = rankArt(totalRP);
  const span = rank.max - rank.min;
  const rankFill = rank.name === "ethereal" || span <= 0
    ? 100
    : Math.min(100, Math.max(0, ((totalRP - rank.min) / span) * 100));
  const displayName = (
    username || currentUser?.email?.split("@")[0] || "athlete"
  ).toLowerCase();
  const dots = weekDots(getFitnessDateObject(), streak, restDays);
  const reached = status === "ready" ? inProgressReached(userSkills || {}) : [];
  const lastDurationLabel = latest ? formatWorkoutDurationLabel(latest.durationSec) : null;
  return (
    <>
      <Navbar />
      <UnverifiedNotice />
      <main className="dash-page" data-screen="dashboard" data-ready={status}>
        <header className="dash-greet">
          <p className="dash-date">{headingDate(getFitnessDateObject())}</p>
          <h1 className="dash-hello">hey, {displayName}</h1>
          <Link to="/settings" className="dash-avatar" aria-label="account">
            <Avatar avatarId={avatarId} name={displayName} size="md" />
          </Link>
        </header>

        {statsNote && status === "ready" && (
          <p className="dash-note">
            {statsNote}{" "}
            <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
              retry
            </button>
          </p>
        )}

        {status !== "ready" ? (
          <p className="dash-note">
            {status === "loading" ? "Loading your progress..." : loadError}{" "}
            {status === "error" && (
              <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
                retry
              </button>
            )}
          </p>
        ) : (
          <div className="dash-grid">
            <section className="dash-card dash-streak">
              <div className="dash-streak-top">
                <span className="dash-flame" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2s2 4 2 6c1.2-.8 2-2.4 2-2.4S20 8.2 20 13a8 8 0 1 1-16 0c0-3 2.2-5.2 3.4-6.4C8 8 8.8 10 8.8 10 9 7 12 2 12 2z" />
                  </svg>
                </span>
                <div className="dash-streak-count">
                  <strong className="dash-streak-num">{visibleStreak}</strong>
                  <div className="dash-streak-copy">
                    <span>day streak</span>
                    <small>+{totalStreakRP} Rp from streak</small>
                  </div>
                </div>
                <div className="dash-longest">
                  <b>{streak.longest}</b>
                  <span>longest</span>
                </div>
              </div>
              <ol className="dash-week">
                {dots.map((dot) => (
                  <li key={dot.key}>
                    <span className={`dash-dot dash-dot--${dot.state}`}>
                      {dot.state === "rest" && (
                        <span className="dash-dot-rest" aria-hidden="true" />
                      )}
                    </span>
                    <span>{dot.label}</span>
                  </li>
                ))}
              </ol>
              <button type="button" className="dash-primary" onClick={startSession}>
                <svg className="dash-btn-icon dash-btn-icon--play" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.2 6.8v10.4L17.8 12 8.2 6.8z" fill="currentColor" />
                </svg>
                <span>{draft ? "resume session" : "start session"}</span>
              </button>
              <button
                type="button"
                className="dash-secondary"
                disabled={loggedToday || logging}
                onClick={handleRest}
              >
                <svg className="dash-btn-icon dash-btn-icon--moon" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M18.2 6.4a7.2 7.2 0 1 0-1.6 12.1 5.8 5.8 0 0 1 1.6-12.1z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>
                  {loggedToday ? "logged today" : logging ? "saving..." : "log rest day"}
                </span>
              </button>
              {logError && <p className="dash-note">{logError}</p>}
            </section>

            <div className="dash-col">
            <section className="dash-block dash-last-block">
              <div className="dash-kicker">
                <span>last workout</span>
                <Link to="/workoutlog">view workout log</Link>
              </div>
              <div className="dash-card dash-last">
              {!latest ? (
                <p className="dash-note">No workouts yet. Start a session when you train.</p>
              ) : (
                <>
                  <div className="dash-last-meta">
                    <span className={`dash-cat dash-cat--${latest.category}`}>{latest.category}</span>
                    <span className="dash-last-when">
                      {formatLogDateCompact(latest.date)}
                      {lastDurationLabel && <> · {lastDurationLabel}</>}
                    </span>
                  </div>
                  <ul className="dash-last-rows">
                    {logExerciseRows(latest).map((row) => (
                      <li key={row.name}>
                        <span>{row.name}</span>
                        <span>{row.detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="dash-last-actions">
                    <button type="button" className="dash-repeat" onClick={repeatWorkout}>
                      <svg className="dash-btn-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M12 5V2L7 7l5 5V9c2.8 0 5 2.2 5 5a5 5 0 0 1-5 5 5 5 0 0 1-4.9-4H5.1A7 7 0 0 0 12 21a7 7 0 0 0 0-14z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>{draft ? "resume" : "repeat"}</span>
                    </button>
                    <Link className="dash-details" to="/workoutlog">
                      details
                    </Link>
                  </div>
                </>
              )}
              </div>
            </section>

            <section className="dash-block dash-month-block">
              <div className="dash-kicker">
                <span>this month</span>
              </div>
              <div className="dash-card dash-month">
              <div className="dash-month-stats">
                <p><b>{monthStats?.workouts ?? 0}</b><span>workouts</span></p>
                <p>
                  <b
                    title={
                      monthStats?.durationSec == null && (monthStats?.timedWorkouts ?? 0) === 0
                        ? "Time trained adds up from workouts that recorded duration, like live sessions."
                        : undefined
                    }
                  >
                    {formatTrainedTime(monthStats?.durationSec)}
                  </b>
                  <span>time trained</span>
                </p>
                <p><b>{monthStats?.sets ?? 0}</b><span>total sets</span></p>
              </div>
              <p className="dash-note">{monthName}</p>
              </div>
            </section>

            </div>
            <div className="dash-col">
            <section className="dash-block dash-rank-block">
              <div className="dash-kicker">
                <span>rank</span>
                <Link to="/howtouseguide">how it works</Link>
              </div>
              <div className="dash-card dash-rank">
              <div className="dash-rank-main">
                {art && <img src={art.src} alt={art.alt} className="dash-rank-mark" />}
                <div className="dash-rank-body">
                  <div className="dash-rank-head">
                    <h2>{rank.name}</h2>
                    <p>{totalRP} Rp</p>
                  </div>
                  <div
                    className="dash-bar"
                    role="progressbar"
                    aria-valuemin={rank.min}
                    aria-valuemax={rank.max}
                    aria-valuenow={totalRP}
                  >
                    <span
                      style={{
                        width: `${rankFill}%`,
                        "--fill": `${Math.max(rankFill / 100, 0.001)}`,
                      }}
                    />
                  </div>
                  <div className="dash-scale">
                    <span>{rank.min}</span>
                    <span className="dash-scale-mid">
                      {rank.until == null ? (
                        "max rank reached"
                      ) : (
                        <>
                          <span className="dash-scale-rp">{rank.until} Rp</span>
                          <span className="dash-scale-to"> to {rank.next}</span>
                        </>
                      )}
                    </span>
                    <span>{rank.name === "ethereal" ? "" : rank.max}</span>
                  </div>
                </div>
              </div>
              </div>
            </section>

            <section className="dash-block dash-reached-block">
              <div className="dash-kicker">
                <span>in progress</span>
                <Link to="/skilltree">skill tree</Link>
              </div>
              <div className="dash-card dash-reached">
              {reached.length === 0 ? (
                <p className="dash-note">No skills in progress.</p>
              ) : (
                <ul className="dash-reached-list">
                  {reached.map((skill) => (
                    <li key={skill.id}>
                      <span className={`dash-skill-art is-${skill.status === "in progress" ? "progress" : skill.status}`} aria-hidden="true">
                        <Drawing load={loadSkillImage} name={skill.name} svgId={`dashboard-${skill.id}`} />
                      </span>
                      <span>
                        <strong>{skill.title}</strong>
                        <small>{skill.group} · {skill.rp} Rp</small>
                      </span>
                      <em>{skill.status}</em>
                    </li>
                  ))}
                </ul>
              )}
              </div>
            </section>

            </div>
            <div className="dash-col">
            <SquadCard key={currentUser?.uid || "signed-out"} uid={currentUser?.uid} />

            <section className="dash-block dash-learn-block">
              <div className="dash-kicker">
                <span>learn</span>
                <Link to="/learn">hub</Link>
              </div>
              <div className="dash-card dash-learn">
              <div className="dash-learn-grid">
                <Link to="/training"><TrainingIcon name="book" />training</Link>
                <Link to="/tutorials"><TrainingIcon name="video" />tutorials</Link>
                <Link to="/terminology"><TrainingIcon name="terms" />terminology</Link>
                <Link to="/howtouseguide"><TrainingIcon name="help" />how to use</Link>
              </div>
              </div>
            </section>

            <section className="dash-block dash-guides-block dash-desktop-only">
              <div className="dash-kicker">
                <span>new guides</span>
              </div>
              <div className="dash-card dash-guides">
              <ul>
                {GUIDES.map((guide) => (
                  <li key={guide.to}>
                    <Link to={guide.to}>
                      <span>{guide.title}</span>
                      <span>read</span>
                    </Link>
                  </li>
                ))}
              </ul>
              </div>
            </section>
            </div>
          </div>
        )}
        {status === "ready" && (
          <button
            type="button"
            className="dash-log-day"
            disabled={loggedToday || logging}
            onClick={handleLogDay}
          >
            {loggedToday ? "day logged" : logging ? "saving..." : "log day"}
          </button>
        )}
      </main>
      <div className="footer-app-chrome">
        <Footer />
      </div>
    </>
  );
}
