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

export function HalfLayPL() {
  return (
    <>
      <Navbar />
      <SkillHero title="half lay planche" identifier="half-lay-pl" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Half Lay Planche")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Half Lay Planche")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Half Lay Planche")}
              </p>
              <p>High Strain Areas: Wrists, Bicep Tendon, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Half Lay Planche sits right between the Straddle Planche and
              the Full Planche. Instead of spreading your legs wide, you squeeze
              your thighs together and extend your hips completely straight,
              while keeping your knees bent around 90 degrees. This mimics the
              exact hip and torso alignment of a full planche without the full
              leg lever, making it one of the best final bridges to the real
              thing.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Half Lay Planche
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Set your hands shoulder-width apart on the floor (turned out
                    around 45 degrees) or on parallettes, with elbows locked and
                    biceps facing forward.
                  </li>
                  <li>
                    Push firmly into the ground to protract and depress your
                    scapula.
                  </li>
                  <li>
                    Enter from a Super Advanced Tuck Planche (or from a Straddle
                    Planche by bringing your thighs together while bending your
                    knees).
                  </li>
                  <li>
                    Lean your shoulders further forward past your wrists as you
                    open your hips until your thighs are completely in line with
                    your torso.
                  </li>
                  <li>
                    Keep your knees bent at roughly 90 degrees with your shins
                    angled upward/back and feet pointed.
                  </li>
                  <li>
                    Squeeze your glutes, abs, and inner thighs to keep your
                    lower back flat and prevent your hips from sagging.
                  </li>
                  <li>
                    Hold the line steadily, then lower back to a tuck or the
                    floor with control.
                  </li>
                  <li>
                    To use this exercise effectively, perform holds at a
                    difficulty where you can hold them for at least 6-8 seconds,
                    counting each hold as a set. If you can't hit that yet, use
                    resistance bands or keep building your Straddle Planche hold
                    time.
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
              Recommended Main Exercises: Straddle Planche, Super Adv. Tuck PL,
              Planche Lean, Band-Assisted Half Lay Planche
            </p>
            <p>
              Recommended Accessory Exercises: Straddle Planche PU, Adv. Tuck
              Planche PU, Pseudo Push-up, Scapular Push-ups
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Push-up"
        name2="Straddle Planche"
        name3="Half Lay Planche"
        name4="Full Planche"
        name5="Full Planche PU"
        link1="/tutorials/pushup"
        link2="/tutorials/straddlepl"
        link3="/tutorials/halflaypl"
        link4="/tutorials/fullpl"
        link5="/tutorials/fullplpu"
        svg1="push-up"
        svg2="straddle-pl"
        svg3="half-lay-pl"
        svg4="full-pl"
        svg5="full-pl-pu"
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
                <li>Straight arms & locked elbows</li>
                <li>Scapula is protracted and depressed</li>
                <li>
                  Hands turned at a 45 degree angle and elbows/biceps facing
                  forward (or neutral on parallettes)
                </li>
                <li>
                  Hips are fully open so thighs form a straight line with your
                  torso
                </li>
                <li>Thighs squeezed together, knees bent around 90 degrees</li>
                <li>
                  Hips are level with shoulders and lower back stays flat
                  (slight posterior pelvic tilt)
                </li>
                <li>Pointed toes with active hamstrings and glutes</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bent arms</li>
                <li>Weak/retracted scapula</li>
                <li>
                  Hips still closed/tucked (turning it back into a Super Adv.
                  Tuck)
                </li>
                <li>High/piked hips or sagging hips</li>
                <li>Arched lower back (banana back)</li>
                <li>
                  Knees drifting apart instead of staying squeezed together
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="half-lay-pl" />
      <Footer />
    </>
  );
}
