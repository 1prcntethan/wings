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

export function ArcherPullup() {
  return (
    <>
      <Navbar />
      <SkillHero title="archer pull-up" identifier="archer-pullup" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Archer Pull-up")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Archer Pull-up")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Archer Pull-up")}
              </p>
              <p>High Strain Areas: Elbows, Bicep Tendon, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Archer Pull-up is the first major unilateral progression on the
              vertical pull path toward the One Arm Chin-Up and One Arm Pull-Up. By
              taking a wide grip and pulling your chest and chin toward one hand while
              keeping your assisting arm straight, you overload one lat and bicep far
              more than a standard two-arm pull-up. You can train it on a straight bar
              or on gymnastics rings (rings let your assisting arm rotate naturally
              and are often gentler on the shoulders). Always train both sides evenly
              so you build balanced unilateral strength.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Archer Pull-up
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Grab the pull-up bar with a wide grip (noticeably wider than
                    shoulder-width; on a straight bar, placing your assisting hand slightly
                    on top or in a false grip makes sliding easier).
                  </li>
                  <li>
                    Start from a controlled dead hang or active hang with both arms straight
                    and your core braced.
                  </li>
                  <li>
                    Depress your shoulders and initiate the pull toward your right hand,
                    driving your right elbow down toward your ribs.
                  </li>
                  <li>
                    As you pull up, keep your left (assisting) arm completely straight and
                    extended out to the side so it only provides light balance and support.
                  </li>
                  <li>
                    Pull until your chin clears the bar beside your working hand, keeping
                    your torso square and avoiding excessive swinging.
                  </li>
                  <li>
                    Lower back down slowly and with control to the bottom hang before
                    repeating on the same side or alternating to your left side.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where
                    you can do 4-8 clean reps per arm for strength, or 8-12 reps per arm for
                    hypertrophy/volume.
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
              Recommended Main Exercises: Waist Pull-up, Chest Pull-up, Wide-Grip
              Pull-up, Typewriter Pull-up
            </p>
            <p>
              Recommended Accessory Exercises: Pull-up, Scapula Pull-up, Active Hang,
              Weighted Pull-ups
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Pull-up"
        name2="Waist Pull-up"
        name3="Archer Pull-up"
        name4="Assisted OAC"
        name5="OAC/OAP"
        link1="/tutorials/pullup"
        link2="/tutorials/waistpullup"
        link3="/tutorials/archerpullup"
        link4="/tutorials/assistedoac"
        link5="/tutorials/oacoap"
        svg1="pull-up"
        svg2="waist-pull-up"
        svg3="archer-pullup"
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
                <li>Wide grip setup (about 1.5x shoulder-width)</li>
                <li>
                  Assisting arm stays completely straight throughout the pull and descent
                </li>
                <li>Chin clears the bar directly over the working hand</li>
                <li>Working elbow drives down toward the ribs, not flared out behind</li>
                <li>Full arm extension at the bottom of every rep</li>
                <li>Controlled tempo with minimal leg swing or kipping</li>
                <li>Equal reps performed on both left and right sides</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bending the assisting arm (turning it into a wide two-arm pull-up)</li>
                <li>
                  Pulling only halfway up instead of getting the chin over the working
                  hand
                </li>
                <li>Kipping or kicking the legs for momentum</li>
                <li>Letting the shoulders shrug up to the ears at the top</li>
                <li>Dropping quickly out of the top instead of controlling the negative</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="archer-pullup" />
      <Footer />
    </>
  );
}
