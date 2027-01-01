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

export function BulgarianSplitSquat() {
  return (
    <>
      <Navbar />
      <SkillHero title="bulgarian split squat" identifier="bulgarian-split-squat" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Bulgarian Split Squat")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Bulgarian Split Squat")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Bulgarian Split Squat")}
              </p>
              <p>High Strain Areas: Knees, Hip Flexors</p>
            </div>
            <div className="overview-explanation">
              The Bulgarian Split Squat takes the regular Split Squat and
              elevates your back foot onto a low bench, box, or couch. Raising
              the rear foot shifts roughly 80-90% of your bodyweight onto the
              front leg and increases the range of motion at both the front hip
              and knee, making it one of the best bodyweight leg builders for
              raw muscle and unilateral strength. It also exposes left-to-right
              strength imbalances quickly and stretches the rear hip flexor
              under load. Unlike a Pistol Squat, it does not demand extreme
              ankle mobility or hip compression, so you can push hard sets close
              to failure safely—and easily scale it later by holding dumbbells
              or wearing a weighted backpack.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Bulgarian Split Squat
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Stand about two feet in front of a low bench or sturdy box (around knee height or slightly lower—too high forces your lower back to arch).
                  </li>
                  <li>
                    Reach one leg back and rest the top of your rear foot (laces down) or the ball of your foot lightly on the bench; treat it as a kickstand for balance, not a weight-bearing leg.
                  </li>
                  <li>
                    Set your front foot flat on the floor with your feet about hip-width apart laterally (avoid standing on a tightrope, which wrecks balance).
                  </li>
                  <li>
                    Brace your core, keep a slight natural forward torso lean if emphasizing glutes or stay more upright to bias the quads, and lower your hips down and slightly back.
                  </li>
                  <li>
                    Descend with control until your back knee hovers just above the floor (or gently kisses a pad) and your front thigh passes parallel.
                  </li>
                  <li>
                    Drive smoothly through your whole front foot—keeping the front knee aligned over your toes—to stand back up without hyperextending your lower back at the top.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps per leg for strength, or 8-12 reps per leg for hypertrophy/volume. Switch sides and match reps on both legs.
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
              Recommended Main Exercises: Bodyweight Squat, Split Squat, Elevated Reverse Lunge
            </p>
            <p>
              Recommended Accessory Exercises: Single-Leg Glute Bridge, Step-Up, Couch Stretch, Calf Raises
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Bodyweight Squat"
        name2="Split Squat"
        name3="Bulgarian Split Squat"
        name4="Pistol Squat"
        name5="Shrimp Squat"
        link1="/tutorials/squat"
        link2="/tutorials/splitsquat"
        link3="/tutorials/bulgariansplitsquat"
        link4="/tutorials/pistolsquat"
        link5="/tutorials/shrimpsquat"
        svg1="bw-squat"
        svg2="split-squat"
        svg3="bulgarian-split-squat"
        svg4="pistol-squat"
        svg5="shrimp-squat"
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
                <li>Front foot stays flat and stable with pressure evenly across the midfoot and heel</li>
                <li>Stance has comfortable hip-width spacing side-to-side for balance</li>
                <li>Roughly 80-90% of your weight stays on the front working leg</li>
                <li>Front knee tracks steadily over the toes without wobbling inward</li>
                <li>Core stays braced with a neutral spine—no lower-back overarching</li>
                <li>Full, controlled descent on every rep before driving up smoothly</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Using a bench that is too high, forcing the pelvis to tilt and lower back to arch</li>
                <li>Setting feet in a straight tightrope line and losing side-to-side balance</li>
                <li>Pushing hard off the rear foot instead of loading the front leg</li>
                <li>Front heel lifting off the ground because the stance is too short</li>
                <li>Bouncing the back knee hard into the floor at the bottom</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="bulgarian-split-squat" />
      <Footer />
    </>
  );
}
