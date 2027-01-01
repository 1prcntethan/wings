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

export function IronCross() {
  return (
    <>
      <Navbar />
      <SkillHero title="iron cross" identifier="iron-cross" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Iron Cross")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Iron Cross")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Iron Cross")}
              </p>
              <p>High Strain Areas: Elbows, Bicep Tendons, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Iron Cross is one of the most well known straight arm skills performed on gymnastics rings. In a regular Ring Support Hold, your arms are directly by your sides and the rings are close to your hips. In an Iron Cross, your arms are extended directly out to your sides with your hands level with your shoulders. The further you lower yourself from the support hold, the further the rings move away from your body, making the last few inches of the movement the most difficult. This is also why you can hold a partial Iron Cross for a few seconds and immediately drop once you reach the full position. A strong Weighted Pull-up alone won’t prepare your elbows for the amount of strain placed on them in an Iron Cross. Get comfortable with a straight arm Ring Support Hold and use assistance to train the full position before attempting it with your entire bodyweight.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Iron Cross
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Get into a support hold on a pair of gymnastics rings with your arms straight and the rings directly by your hips.</li>
                  <li>Depress your shoulders, squeeze your glutes, and keep your legs straight and together.</li>
                  <li>Slowly lower yourself by allowing both rings to move out to your sides at the same rate while keeping your elbows locked.</li>
                  <li>Continue lowering yourself until your hands are level with your shoulders and both arms are parallel to the ground.</li>
                  <li>Push down on both rings to hold yourself in this position with your torso upright and your feet directly underneath your hips.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can hold the position for 4-10 seconds per set (use a counterweight system or keep your feet supported on the ground with low rings to decrease the difficulty). Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: Feet Assisted Iron Cross Hold, Counterweight Assisted Iron Cross Hold, Assisted Iron Cross Pulls</p>
            <p>Recommended Accessory Exercises: Ring Support Hold, Scapula Pull-ups, Straight Arm Cable Pulldowns, Cable Cross Pulls</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Scapula Pull-up"
        name2="Pull-up"
        name3="Weighted Pull-ups"
        name4="Iron Cross"
        name5="N/A"
        link1="/tutorials/scapulapullup"
        link2="/tutorials/pullup"
        link3="/tutorials/weightedpullups"
        link4="/tutorials/ironcross"
        link5="#"
        svg1="scapula-pull-up"
        svg2="pull-up"
        svg3="weighted-pull-up"
        svg4="iron-cross"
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
                  <li>Arms are completely straight and parallel to the ground</li>
                  <li>Both rings are level with the shoulders</li>
                  <li>Shoulders stay depressed</li>
                  <li>Hips and feet stay directly underneath the shoulders</li>
                  <li>Legs are straight and together</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Bending the elbows to shorten the lever</li>
                  <li>Stopping with the hands below shoulder height</li>
                  <li>Allowing one shoulder to drop lower than the other</li>
                  <li>Resting the forearms on the straps</li>
                  <li>Piking at the hips or swinging into the hold</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial
        identifier="iron-cross"
        note="The first video explains the different cross positions on rings. The second covers setting up a pulley system for assisted holds."
      />
      <Footer />
    </>
  );
}
