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

export function DeepHSPU() {
  return (
    <>
      <Navbar />
      <SkillHero title="deep hspu" identifier="deep-hspu" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Deep HSPU")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Deep HSPU")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Deep HSPU")}
              </p>
              <p>High Strain Areas: Shoulders, Wrists, Elbows</p>
            </div>
            <div className="overview-explanation">
              The Deep Handstand Push-Up (Deep HSPU, also called a Deficit HSPU) takes the standard floor HSPU and removes the floor as a depth stop. By elevating your hands on parallettes, handstand blocks, or dip bars, your head passes well below your hands until your shoulders nearly touch the bars—roughly doubling the hardest part of the range of motion. That bottom deficit position puts massive demand on your deltoids, triceps, upper chest, and shoulder stability while forcing you to maintain freestanding balance through a much deeper shift in center of gravity. Build up to full deficit depth gradually by stacking books or plates beneath your head on wall-assisted and freestanding reps before going all the way down to shoulder-to-bar depth.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Deep HSPU
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Set sturdy parallettes or handstand blocks slightly wider than shoulder-width apart and grip them firmly with neutral wrists.</li>
                  <li>Kick up or press into a clean, stacked freestanding handstand with your elbows locked, shoulders elevated, core braced, and legs tight together.</li>
                  <li>Initiate the descent by leaning your shoulders slightly forward as you bend your elbows backward at roughly a 45-degree angle (never straight out to the sides).</li>
                  <li>Lower slowly and under complete control, letting your head pass smoothly between your hands below bar level until your shoulders reach hand height (or your deepest controlled range).</li>
                  <li>Keep your core braced and body rigid at the bottom—avoid arching your lower back excessively just to feel deeper.</li>
                  <li>Drive forcefully through your hands, pushing your body vertically upward and slightly back toward the stacked handstand line until your elbows lock out completely at the top.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps for strength, or 8-12 reps for hypertrophy/volume (adjust deficit height or use chest-to-wall deficit HSPUs to match your level).</li>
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
            <p>Recommended Main Exercises: HSPU, Chest-to-Wall Deep HSPU, Deep Elevated Pike PU (Hands on Parallettes), Slow Deep HSPU Negatives</p>
            <p>Recommended Accessory Exercises: Bent Arm Stand, Assisted HSPU, Weighted Dips, Overhead / Shoulder Mobility Drills</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Assisted HSPU"
        name2="HSPU"
        name3="Deep HSPU"
        name4="90 Degree PU"
        name5="N/A"
        link1="/tutorials/assistedhspu"
        link2="/tutorials/hspu"
        link3="/tutorials/deephspu"
        link4="/tutorials/ninetydegpu"
        link5="#"
        svg1="assisted-hspu"
        svg2="hspu"
        svg3="deep-hspu"
        svg4="ninety-deg-pu"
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
                  <li>Hands grip parallettes or blocks securely with stacked, neutral wrists</li>
                  <li>Elbows track forward/inward (roughly 45 degrees from torso) rather than flaring wide</li>
                  <li>Shoulders descend smoothly below head level until hands reach shoulder height</li>
                  <li>Body stays tight and aligned with braced abs and squeezed glutes throughout the rep</li>
                  <li>Controlled eccentric descent with a brief, owned bottom position—no bouncing</li>
                  <li>Full elbow lockout and vertical handstand line restored at the top of every rep</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Flaring the elbows straight out to 90 degrees, straining the shoulder joints</li>
                  <li>Arching heavily into a banana back at the bottom to fake extra depth</li>
                  <li>Kipping or whipping the legs to help drive out of the bottom deficit</li>
                  <li>Cutting depth right at head level (turning it back into a standard floor HSPU)</li>
                  <li>Dropping uncontrolled into the bottom and losing freestanding balance</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="deep-hspu" />
      <Footer />
    </>
  );
}
