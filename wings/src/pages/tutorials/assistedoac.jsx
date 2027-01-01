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

export function AssistedOAC() {
  return (
    <>
      <Navbar />
      <SkillHero title="assisted oac" identifier="assisted-oac" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Assisted OAC")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Assisted OAC")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Assisted OAC")}
              </p>
              <p>High Strain Areas: Elbows, Bicep Tendon, Forearms</p>
            </div>
            <div className="overview-explanation">
              The Assisted One Arm Chin-Up (Assisted OAC) is the most practical bridge
              from Archer Pull-ups to full unilateral pulling. Because the supinated
              (underhand, palm facing you) grip puts your biceps in their strongest
              mechanical position, almost every athlete unlocks the One Arm Chin-Up
              before the pronated One Arm Pull-Up. Assistance methods—like a
              counterweight pulley, a resistance band looped around the bar, a
              towel/strap held lower with your free hand, or finger-assisted reps—let
              you dial in the exact load so you can train full range of motion without
              wrecking your inner elbows. Respect elbow recovery here: medial elbow
              irritation (golfer's elbow) is the #1 setback when ramping up OAC volume
              too fast.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Assisted OAC
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Choose your assistance setup: a counterweight pulley (most measurable),
                    a resistance band held with your free hand, a towel draped over the bar,
                    or 1-3 fingers of your assisting hand on the bar.
                  </li>
                  <li>
                    Grip the bar with your working hand in a supinated (underhand) grip and
                    hang with your arm fully extended.
                  </li>
                  <li>
                    Set your working shoulder by depressing and engaging your scapula
                    (active hang) before bending the elbow.
                  </li>
                  <li>
                    Initiate the pull by driving your working elbow down toward your ribs,
                    relying on your working lat and bicep while using your assisting hand
                    only as much as needed to stay smooth.
                  </li>
                  <li>
                    Keep your chest squared and core braced to resist twisting excessively
                    away from the working arm.
                  </li>
                  <li>
                    Pull all the way until your chin clearly passes over the bar, keeping
                    your working shoulder packed down rather than shrugging into your ear.
                  </li>
                  <li>
                    Lower slowly under control (2-3 seconds) all the way back to a full
                    hang—don't cut the bottom range short, since the dead-hang initiation is
                    the hardest part of a real OAC.
                  </li>
                  <li>
                    To use this exercise effectively, choose an assistance level where you
                    can perform 3-6 clean reps per arm for strength, gradually reducing
                    assistance (fewer fingers, lower towel grip, or lighter
                    band/counterweight) over weeks.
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
              Recommended Main Exercises: Archer Pull-up, Weighted Pull-ups (and
              Weighted Chin-ups), OAC Eccentrics (Negatives), Pulley/Band-Assisted OAC
            </p>
            <p>
              Recommended Accessory Exercises: Pull-up, Scapula Pull-up, Active Hang,
              Forearm & Bicep Tendon Conditioning
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Pull-up"
        name2="Archer Pull-up"
        name3="Assisted OAC"
        name4="Assisted OAP"
        name5="OAC/OAP"
        link1="/tutorials/pullup"
        link2="/tutorials/archerpullup"
        link3="/tutorials/assistedoac"
        link4="/tutorials/assistedoap"
        link5="/tutorials/oacoap"
        svg1="pull-up"
        svg2="archer-pullup"
        svg3="assisted-oap-oac"
        svg4="assisted-oap-oac"
        svg5="oac-oap"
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
                <li>Working hand uses a secure supinated (underhand) grip</li>
                <li>
                  Full arm extension at the bottom with an active scapular pull to start
                  each rep
                </li>
                <li>Chin clears the bar cleanly at the top</li>
                <li>
                  Assisting hand stays light and consistent (no sudden yanking with the
                  off-hand)
                </li>
                <li>Core braced to minimize torso spin and leg swing</li>
                <li>Slow, controlled eccentric all the way back to the bottom</li>
                <li>Equal reps and assistance levels trained on both arms</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Letting the assisting hand do most of the pulling</li>
                <li>
                  Cutting the bottom range of motion short (skipping the dead-hang start)
                </li>
                <li>Kipping or swinging the legs to clear the chin</li>
                <li>Shrugging the working shoulder up toward the ear</li>
                <li>Ramping up weekly volume too fast and ignoring inner-elbow soreness</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="assisted-oac" />
      <Footer />
    </>
  );
}
