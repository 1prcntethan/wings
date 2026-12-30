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

export function Butterfly() {
  return (
    <>
      <Navbar />
      <SkillHero title="butterfly" identifier="butterfly" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Butterfly")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Butterfly")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Butterfly")}
              </p>
              <p>High Strain Areas: Elbows, Bicep Tendons, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Butterfly (Straight Arm Muscle-up) is one of the most difficult vertical pulling exercises in calisthenics. In a regular Ring Muscle-up, you bend your elbows and keep the rings close to your body as you transition from a Pull-up into a Dip. In a Butterfly, your elbows stay completely straight as the rings travel out to the sides and back down toward your hips. The most difficult portion of the movement is around the Iron Cross position, where your arms are extended directly out to your sides and the rings are furthest away from your body. This places an extreme amount of strain on the shoulders and bicep tendons, making assisted Iron Cross work and straight arm conditioning especially important before attempting the full movement.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Butterfly
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Grip a pair of gymnastics rings and hang directly underneath them with your arms straight, legs together, and feet off the ground.</li>
                  <li>Depress your shoulders and engage your core and glutes to keep your body straight and prevent yourself from swinging.</li>
                  <li>Pull the rings out to the sides and down in a wide arc while keeping both elbows completely locked.</li>
                  <li>Continue pulling yourself vertically upward until your arms are extended directly out to the sides at shoulder height in an Iron Cross position.</li>
                  <li>Pull the rings in toward your hips until your arms are by your sides and you are fully supported above the rings.</li>
                  <li>Pause briefly in the support hold, then reverse the movement under control through the Iron Cross and back down to the starting hang.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can do 3-5 clean reps per set (use a counterweight system or a qualified spotter to assist both the pulling and lowering portions of the movement).</li>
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
            <p>Recommended Main Exercises: Assisted Butterfly, Assisted Iron Cross Pulls, Iron Cross Hold, Assisted Butterfly Negatives</p>
            <p>Recommended Accessory Exercises: Ring Support Hold, Scapula Pull-ups, Straight Arm Cable Pulldowns, Straight Arm Conditioning</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Scapula Pull-up"
        name2="Pull-up"
        name3="Weighted Pull-ups"
        name4="Butterfly"
        name5="N/A"
        link1="/tutorials/scapulapullup"
        link2="/tutorials/pullup"
        link3="/tutorials/weightedpullups"
        link4="/tutorials/butterfly"
        link5="#"
        svg1="scapula-pull-up"
        svg2="pull-up"
        svg3="weighted-pull-up"
        svg4="butterfly"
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
                  <li>Both elbows stay locked from the hang to the support hold</li>
                  <li>Rings travel in a smooth and symmetrical arc</li>
                  <li>Torso stays upright throughout the pull</li>
                  <li>Both arms pass through the Iron Cross at the same time</li>
                  <li>Rings finish close to the hips with the shoulders depressed</li>
                  <li>Lowering portion is performed with control through the full range of motion</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Bending the elbows and turning the movement into a regular Ring Muscle-up</li>
                  <li>Kipping with the hips or swinging the legs to initiate the pull</li>
                  <li>Pulling one ring down faster than the other</li>
                  <li>Leaning excessively forward to get above the rings</li>
                  <li>Dropping through the Iron Cross position on the way down</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial
        identifier="butterfly"
        note="The first video shows the straight arm pull with a Victorian finish. For the Butterfly, continue to a support hold above the rings. The second video covers the assisted rings setup."
      />
      <Footer />
    </>
  );
}
