import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatDate, getFitnessDateObject } from "../config/firestore.js";
import { loadOwnSquad } from "../config/squads.js";
import { reportError } from "../config/sentry.js";
import { squadOverview, thisWeekRange } from "../utilites/squadstats.js";

export function SquadCard({ uid }) {
  const [status, setStatus] = useState(uid ? "loading" : "ready");
  const [squad, setSquad] = useState(null);
  const [days, setDays] = useState(0);
  const [tier, setTier] = useState("");

  useEffect(() => {
    if (!uid) return undefined;
    let cancelled = false;
    loadOwnSquad(uid)
      .then((loaded) => {
        if (cancelled) return;
        if (!loaded?.squad) {
          setSquad(null);
          setStatus("ready");
          return;
        }
        const todayKey = formatDate(getFitnessDateObject());
        const overview = squadOverview(loaded.members, thisWeekRange(todayKey), todayKey);
        setSquad(loaded.squad);
        setDays(overview.days);
        setTier(overview.tier);
        setStatus("ready");
      })
      .catch((error) => {
        reportError(error, { where: "dashboard-squad" });
        if (!cancelled) {
          setSquad(null);
          setStatus("error");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [uid]);

  const inSquad = status === "ready" && squad;
  const label = inSquad ? squad.name : "start a squad";

  return (
    <section className="dash-block dash-squad-block" aria-label="Squad">
      <div className="dash-kicker">
        <span>squad</span>
        <Link to="/squad">open</Link>
      </div>
      <Link
        to="/squad"
        className={`dash-card dash-squad${inSquad ? " dash-squad--live" : ""}`}
      >
        <div className="dash-squad-inner">
          <div className="dash-squad-text">
            <h2>{status === "loading" ? "loading squad" : label}</h2>
            <p className="dash-squad-copy">
              {status === "error" && "Couldn't load your squad. Open it to retry."}
              {status === "loading" && "Checking your squad."}
              {status === "ready" && inSquad && `${tier} · ${days} ${days === 1 ? "day" : "days"} this week`}
              {status === "ready" && !inSquad && "train with friends. compare streaks and ranks."}
            </p>
          </div>
          {inSquad && <span className="dash-squad-tier">{tier}</span>}
        </div>
      </Link>
    </section>
  );
}
