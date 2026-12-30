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

export function ISit() {
  return (
    <>
      <Navbar />
      <SkillHero title="i-sit" identifier="i-sit" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("I-sit")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("I-sit")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("I-sit")}
              </p>
              <p>High Strain Areas: Wrists, Shoulders, Hip Flexors</p>
            </div>
            <div className="overview-explanation">
              The I-sit is the progression between the V-sit and the Manna. As you progress from an L-sit to a V-sit, most of the movement comes from lifting your legs higher using your hip flexors and abs. However, as you approach the I-sit, you also have to push your hips further in front of your hands to balance out the weight of your upper body leaning backwards. This requires a good amount of shoulder extension strength, which becomes even more important when training for the Manna. One of the most effective ways to train the top portion of the I-sit is to bring both knees close to your chest in a Tuck V-sit and slowly extend your legs while keeping your thighs as close to your torso as possible.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ I-sit
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Sit down with your legs straight out in front of you and grip a pair of parallettes beside your hips.</li>
                  <li>Push down through the parallettes with your elbows locked and your shoulders depressed, lifting yourself into an L-sit.</li>
                  <li>Raise both legs above horizontal while leaning your upper body back slightly into a V-sit.</li>
                  <li>Push your hips forward and upward while actively compressing your thighs toward your chest.</li>
                  <li>Continue raising your legs until they are perpendicular to the ground with your knees locked, feet together, and toes pointed straight up.</li>
                  <li>Hold this position, then slowly lower your legs through the V-sit and L-sit before lowering your hips back down to the ground.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can hold the position for 5-15 seconds per set (use a Single Leg I-sit or a High V-sit to decrease the difficulty). Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: High V-sit, Single Leg I-sit, Tuck V-sit Leg Extensions, V-sit to I-sit Raises</p>
            <p>Recommended Accessory Exercises: L-sit Compression, Seated Pike Leg Lifts, Reverse Support Hold, Seated Pike Stretch</p>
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
                  <li>Both legs are perpendicular to the ground</li>
                  <li>Thighs stay compressed close to the torso</li>
                  <li>Hips are elevated and pushed in front of the hands</li>
                  <li>Shoulders remain depressed with the elbows locked out</li>
                  <li>Knees stay straight with the feet together and toes pointed</li>
                  <li>Legs lower smoothly through the V-sit</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Bending the knees as the legs approach vertical</li>
                  <li>Throwing the head and upper body backwards to gain momentum</li>
                  <li>Letting the hips drop as the feet rise</li>
                  <li>Bending the elbows and sinking between the parallettes</li>
                  <li>Allowing one leg to fall forward during the hold</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial
        identifier="i-sit"
        note="The first video shows the I-sit and Manna. The second covers compression drills for lifting your legs higher."
      />
      <Footer />
    </>
  );
}
