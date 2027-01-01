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

export function Manna() {
  return (
    <>
      <Navbar />
      <SkillHero title="manna" identifier="manna" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Manna")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Manna")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Manna")}
              </p>
              <p>High Strain Areas: Shoulders, Wrists, Elbows</p>
            </div>
            <div className="overview-explanation">
              The Manna is the final progression of the L-sit in calisthenics and gymnastics. The main difference between the I-sit and the Manna is the position of your hips. In an I-sit, your legs point straight up with your hips still relatively close to the ground. In a full Manna, your hips are pushed all the way up to shoulder height with your legs parallel to the ground above your torso. This is why many people who already have a solid I-sit still struggle to get their hips any higher. Training the Middle Split Hold (a wide straddle hold with your hips pushed in front of your hands) allows you to work on this portion of the movement without having to fully compress both legs against your chest.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Manna
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Sit on the ground in a wide straddle with your knees straight and your hands planted beside your hips, fingers facing outwards or slightly backwards.</li>
                  <li>Lock your elbows and push down through your palms to lift your hips and both legs off the ground.</li>
                  <li>Lean your shoulders backwards and push your hips forward in front of your hands, keeping your legs straddled.</li>
                  <li>Continue pressing down through your hands and lifting your hips upward as your torso approaches horizontal.</li>
                  <li>Bring your legs together over your torso with your hips at shoulder height, knees locked, and legs parallel to the ground.</li>
                  <li>Hold the Manna with your arms straight, then open your legs back into a straddle and slowly lower your hips to the starting position.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can hold the position for 4-10 seconds per set (use a Feet-Assisted Middle Split Hold or Straddle Manna to decrease the difficulty). Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: Middle Split Hold, Middle Split Hold Hip Raises, Straddle Manna, Assisted Manna</p>
            <p>Recommended Accessory Exercises: I-sit, Seated Straddle Leg Lifts, Reverse Support Hold, Shoulder Extension Mobility</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="L-sit Compression"
        name2="L-sit"
        name3="V-sit"
        name4="I-sit"
        name5="Manna"
        link1="/tutorials/lsitcompression"
        link2="/tutorials/lsit"
        link3="/tutorials/vsit"
        link4="/tutorials/isit"
        link5="/tutorials/manna"
        svg1="l-sit-comp"
        svg2="l-sit"
        svg3="v-sit"
        svg4="i-sit"
        svg5="manna"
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
                  <li>Elbows remain completely locked throughout the movement</li>
                  <li>Hands push firmly into the ground with even pressure on both sides</li>
                  <li>Hips rise to the same height as the shoulders</li>
                  <li>Torso stays approximately parallel to the ground</li>
                  <li>Legs are straight and together above the torso</li>
                  <li>Hips lower back down smoothly under control</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Bending the elbows as the hips rise</li>
                  <li>Throwing the legs backwards while keeping the hips low</li>
                  <li>Bending the knees to decrease the amount of compression needed</li>
                  <li>Shifting the majority of your weight onto one shoulder</li>
                  <li>Dropping out of the hold and forcing the shoulders into excessive extension</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="manna" />
      <Footer />
    </>
  );
}
