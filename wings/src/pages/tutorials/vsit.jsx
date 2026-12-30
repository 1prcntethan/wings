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

export function VSit() {
  return (
    <>
      <Navbar />
      <SkillHero title="v-sit" identifier="v-sit" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("V-sit")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("V-sit")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("V-sit")}
              </p>
              <p>High Strain Areas: Wrists, Hip Flexors, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The V-sit is an intermediate core skill in calisthenics and is usually the next progression after learning the L-sit. One of the most common issues people run into when training for the V-sit is being able to hold an L-sit for 20+ seconds but barely being able to lift their legs any higher. As you bring your legs closer to your torso, your hip flexors have to contract in an increasingly shortened position while your hamstrings are stretched further. This is why exercises such as L-sit Compression, where you actively lift your straight legs off the ground from a seated position, are especially useful for learning the V-sit.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ V-sit
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Sit on the ground with your legs extended straight out in front of you and your feet together.</li>
                  <li>Place your hands flat on the ground beside your hips (or grip a pair of parallettes) with your arms shoulder-width apart.</li>
                  <li>Lock your elbows and push down through your hands, depressing your shoulders and lifting your hips and heels off the ground into an L-sit.</li>
                  <li>Lean back slightly and bring your hips forward while simultaneously raising your legs above horizontal.</li>
                  <li>Contract your quads to keep your knees completely straight and point your toes, forming a V shape with your torso and legs.</li>
                  <li>Hold this position with your hips off the ground, then slowly lower your legs back down to an L-sit and return to the starting position.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can hold the position for 5-15 seconds per set (use a Tuck V-sit or Single Leg V-sit to decrease the difficulty). Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: L-sit, Tuck V-sit, Single Leg V-sit, L-sit to V-sit Raises</p>
            <p>Recommended Accessory Exercises: L-sit Compression, Seated Pike Leg Lifts, Parallette Support Hold, Seated Pike Stretch</p>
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
                  <li>Arms stay completely straight with the elbows locked out</li>
                  <li>Shoulders are depressed throughout the hold</li>
                  <li>Hips remain off the ground and slightly in front of the hands</li>
                  <li>Both legs are raised evenly above horizontal</li>
                  <li>Knees stay locked with the feet together and toes pointed</li>
                  <li>Legs lower back to an L-sit with control</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Bending the knees to bring the feet higher</li>
                  <li>Leaning the torso too far back without actively lifting the legs</li>
                  <li>Letting the hips rest on the floor during the hold</li>
                  <li>Shrugging the shoulders up toward the ears</li>
                  <li>Swinging the legs up and immediately dropping back down</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="v-sit" />
      <Footer />
    </>
  );
}
