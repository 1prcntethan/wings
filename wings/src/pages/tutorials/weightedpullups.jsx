import Navbar from "../../components/navbar";
import ProgressionChart from "../../components/progressionchart";
import SkillHero from "../../components/skillhero";
import "./skillpage.css";
import { Link } from "react-router-dom";
import { svgDivider } from "../../utilites/svg-divider";
import { skillDiff } from "../../utilites/skilldifficulties";
import { skillMuscle } from "../../utilites/skillmuscles";
import { skillTime } from "../../utilites/skilltime";
import TutorialReturn from "../../components/tutorialreturn";
import YTTutorial from "../../components/yttutorials";
import Footer from "../../components/footer";

export function WeightedPullups() {
  return (
    <>
      <Navbar />
      <SkillHero title="weighted pull-ups" identifier="weighted-pull-up" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Weighted Pull-ups")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Weighted Pull-ups")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Weighted Pull-ups")}
              </p>
              <p>High Strain Areas: Elbows, Forearms, Shoulders</p>
            </div>
            <div className="overview-explanation">
              Weighted Pull-ups are one of the highest-return exercises in all of
              calisthenics. Once regular bodyweight pull-ups become easy (around
              12-15+ clean reps), adding external load with a dip belt, weight vest,
              or backpack lets you progressively overload your lats, biceps, and upper
              back in small, measurable jumps—just like barbell strength training.
              Because raw pulling strength carries over directly to almost every
              advanced pull skill, building a heavy weighted pull-up will accelerate
              your progress on the Full Front Lever, Clean Muscle-Up, and OAC/OAP.
              Keep your form strict as the weight climbs so you're actually getting
              stronger rather than just swinging heavier plates.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Weighted Pull-ups
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Secure your added weight using a dip belt (best for heavy plates or
                    kettlebells), a weight vest, or a snug backpack so the load hangs
                    steadily without swinging.
                  </li>
                  <li>
                    Step up and grip the bar slightly wider than shoulder-width with a
                    pronated (overhand) grip—or neutral/supinated depending on your goal—and
                    settle into a controlled dead hang.
                  </li>
                  <li>
                    Keep your legs straight or neatly crossed behind the weight, brace your
                    abs, and depress your shoulders to engage your lats.
                  </li>
                  <li>
                    Pull powerfully upward by driving your elbows down toward your sides,
                    keeping your chest tall and your torso steady.
                  </li>
                  <li>
                    Pull until your chin clearly clears the bar (or higher to your upper
                    chest on lighter explosive sets) without craning your neck.
                  </li>
                  <li>
                    Pause briefly at the top, then lower slowly and smoothly back to a full
                    dead hang with straight arms before starting the next rep.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a weight where you
                    can do 3-6 clean reps for max strength, or 6-10 reps for
                    hypertrophy/volume, adding small increments (2.5-5 lb / 1-2.5 kg) once
                    you hit the top of your target rep range cleanly.
                  </li>
                </ul>

                <label className="read-more-label" htmlFor="skill-read-more">
                  Show less
                </label>
              </div>
              <label className="read-more-label" htmlFor="skill-read-more">
                Read more...
              </label>
            </div>
          </div>

          <div className="recommended-info">
            <p>
              Recommended Main Exercises: Chest Pull-up, Pull-up, Waist Pull-up, Heavy
              Weighted Singles/Triples (once experienced)
            </p>
            <p>
              Recommended Accessory Exercises: Scapula Pull-up, Deadhang, Active Hang,
              Inverted Row
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Pull-up"
        name2="Chest Pull-up"
        name3="Weighted Pull-ups"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/pullup"
        link2="/tutorials/chestpullup"
        link3="/tutorials/weightedpullups"
        link4="#"
        link5="#"
        svg1="pull-up"
        svg2="chest-pull-up"
        svg3="weighted-pull-up"
        svg4="NA"
        svg5="NA"
      />
      <TutorialReturn />
      {svgDivider.get("2")}
      <div className="technique-form-container">
        <div className="technique-form">
          <div className="skill-section-title">technique & form</div>
          <div className="technique-form-content">
            <div>
              Good Form Cues:
              <ul>
                <li>Full dead hang with locked elbows at the bottom of every rep</li>
                <li>Chin clears the bar cleanly at the top without jutting the neck up</li>
                <li>Weight stays still and controlled beneath you (no swinging)</li>
                <li>Elbows drive down toward the ribs with strong scapular depression</li>
                <li>Core braced and legs steady throughout the set</li>
                <li>
                  Controlled eccentric lowering (2 seconds down) to protect elbows and
                  build strength
                </li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Half-repping and never locking out at the bottom</li>
                <li>
                  Kipping, kicking the legs, or swinging the weight to get over the bar
                </li>
                <li>Craning the neck up to barely scrape the chin near bar height</li>
                <li>Loading too much weight too soon and letting form break down</li>
                <li>Dropping fast into the bottom hang with heavy weight attached</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="weighted-pull-up" />
      <Footer />
    </>
  );
}
