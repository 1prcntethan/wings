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

export function AssistedOAP() {
  return (
    <>
      <Navbar />
      <SkillHero title="assisted oap" identifier="assisted-oap" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Assisted OAP")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Assisted OAP")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Assisted OAP")}
              </p>
              <p>High Strain Areas: Elbows, Bicep Tendon, Forearms, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Assisted One Arm Pull-Up (Assisted OAP) builds directly on the
              Assisted OAC by switching your working hand to a pronated (overhand,
              palm facing away) grip. That grip change reduces mechanical leverage
              from the biceps and places noticeably heavier demand on your lats,
              brachioradialis, forearms, and shoulder stabilizers—especially in the
              bottom half of the pull. Because it's easy to unconsciously twist your
              body until your hand feels like a chin-up, using clean, measurable
              assistance (like a counterweight pulley, a centered band/strap held
              under your working hand, or finger assistance) helps you lock in the
              true pronated pull path while keeping your elbows healthy.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Assisted OAP
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Set up your assistance so it pulls vertically without dragging you
                    off-center: a counterweight pulley, a band/rope held below your working
                    hand, a strap/towel, or 1-2 assisting fingers on the bar.
                  </li>
                  <li>
                    Grab the bar with your working hand in a pronated (overhand) grip and
                    hang with a fully straightened arm.
                  </li>
                  <li>
                    Engage your lat and depress your scapula out of the dead hang before
                    bending your elbow—this bottom initiation is critical for pronated
                    one-arm pulling.
                  </li>
                  <li>
                    Drive your working elbow down and slightly forward while keeping your
                    torso facing straight ahead rather than rotating into a supinated angle.
                  </li>
                  <li>
                    Keep your assisting hand light and steady so your working side carries
                    the true overload through the sticking point.
                  </li>
                  <li>
                    Pull until your chin clears the bar, keeping your shoulders packed down
                    and your legs quiet and braced.
                  </li>
                  <li>
                    Lower back down slowly with full control until your arm is completely
                    straight before starting the next rep.
                  </li>
                  <li>
                    To use this exercise effectively, select an assistance level that lets
                    you hit 3-6 strict reps per arm for strength, progressively lowering the
                    assistance over time as your pronated pull gets stronger.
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
              Recommended Main Exercises: Assisted OAC, Weighted Pull-ups, OAP
              Eccentrics (Negatives), Pulley/Band-Assisted OAP
            </p>
            <p>
              Recommended Accessory Exercises: Archer Pull-up, One-Arm Active Hang,
              Scapula Pull-up, Lock-Off Holds (Top & 90 Degree)
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Pull-up"
        name2="Assisted OAC"
        name3="Assisted OAP"
        name4="OAC/OAP"
        name5="N/A"
        link1="/tutorials/pullup"
        link2="/tutorials/assistedoac"
        link3="/tutorials/assistedoap"
        link4="/tutorials/oacoap"
        link5="#"
        svg1="pull-up"
        svg2="assisted-oap-oac"
        svg3="assisted-oap-oac"
        svg4="oac-oap"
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
                <li>
                  Working hand maintains a true pronated (overhand) grip throughout the
                  rep
                </li>
                <li>Clear scapular depression and lat engagement out of the dead hang</li>
                <li>Torso stays square without twisting to turn the rep into a chin-up</li>
                <li>Chin clears the bar cleanly at the top</li>
                <li>Full elbow extension at the bottom of every rep</li>
                <li>Minimal assistance from the off-hand and zero leg kipping</li>
                <li>Balanced training volume on left and right arms</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Rotating the body mid-rep so the grip effectively becomes a chin-up</li>
                <li>Relying heavily on the assisting hand through the sticking point</li>
                <li>Stopping short of full extension at the bottom</li>
                <li>Kicking or swinging the legs to get past 90 degrees</li>
                <li>Collapsing into a loose, unengaged shoulder at the bottom hang</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="assisted-oap" />
      <Footer />
    </>
  );
}
