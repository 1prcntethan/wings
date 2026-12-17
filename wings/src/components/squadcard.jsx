import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RankMark } from "./rankmark.jsx";
import { formatDate, getFitnessDateObject } from "../config/firestore.js";
import { loadOwnSquad } from "../config/squads.js";
import { reportError } from "../config/sentry.js";
import { previewSquadHome, squadPreviewScreen } from "../utilites/squadpreview.js";
import { squadGroupRank, squadOverview, thisWeekRange } from "../utilites/squadstats.js";

function cardFromMembers(squad, members) {
  const todayKey = formatDate(getFitnessDateObject());
  const overview = squadOverview(members, thisWeekRange(todayKey), todayKey);
  const group = squadGroupRank(members, todayKey);
  return { squad, days: overview.days, rankName: group.name };
}

export function SquadCard({ uid }) {
  const preview = squadPreviewScreen() === "home";
  const [status, setStatus] = useState(uid ? "loading" : "ready");
  const [squad, setSquad] = useState(null);
  const [days, setDays] = useState(0);
  const [rankName, setRankName] = useState("");

  useEffect(() => {
    if (preview || !uid) return undefined;
    let cancelled = false;
    loadOwnSquad(uid)
      .then((loaded) => {
        if (cancelled) return;
        if (!loaded?.squad) {
          setSquad(null);
          setStatus("ready");
          return;
        }
        const next = cardFromMembers(loaded.squad, loaded.members);
        setSquad(next.squad);
        setDays(next.days);
        setRankName(next.rankName);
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
  }, [uid, preview]);

  const previewFixture = preview ? previewSquadHome() : null;
  const fixture = previewFixture
    ? cardFromMembers(previewFixture.squad, previewFixture.members)
    : null;
  const shownSquad = fixture?.squad || squad;
  const shownDays = fixture ? fixture.days : days;
  const shownRank = fixture ? fixture.rankName : rankName;
  const shownStatus = fixture ? "ready" : status;
  const inSquad = shownStatus === "ready" && shownSquad;
  const label = inSquad ? shownSquad.name : "start a squad";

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
            <h2>{shownStatus === "loading" ? "loading squad" : label}</h2>
            <p className="dash-squad-copy">
              {shownStatus === "error" && "Couldn't load your squad. Open it to retry."}
              {shownStatus === "loading" && "Checking your squad."}
              {shownStatus === "ready" && inSquad && `${shownRank} · ${shownDays} ${shownDays === 1 ? "day" : "days"} this week`}
              {shownStatus === "ready" && !inSquad && "train with friends. compare streaks and ranks."}
            </p>
          </div>
          {inSquad && <RankMark name={shownRank} size="card" />}
        </div>
      </Link>
    </section>
  );
}
