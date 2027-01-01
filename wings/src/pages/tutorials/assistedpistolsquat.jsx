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

export function AssistedPistolSquat() {
  return (
    <>
      <Navbar />
      <SkillHero title="assisted pistol squat" identifier="assisted-pistol-squat" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Assisted Pistol Squat")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Assisted Pistol Squat")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Assisted Pistol Squat")}
              </p>
              <p>High Strain Areas: Knees, Ankles</p>
            </div>
            <div className="overview-explanation">
              The Assisted Pistol Squat is the most direct stepping stone between
              basic split squats and an unassisted Pistol Squat. By holding onto
              gymnastics rings, a suspension trainer, a sturdy pole, or a
              doorframe, you offload just enough bodyweight and stabilize your
              balance so you can practice the exact bottom position and movement
              path of a full single-leg squat. It also lets you gradually build
              ankle dorsiflexion, knee tolerance, and hip flexor compression at
              full depth. As you get stronger, use less arm pull—switching from
              two hands, to a few fingertips, to a light band—until your working
              leg does all the work.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Assisted Pistol Squat
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Stand facing gymnastics rings, a vertical pole, or a doorframe and grip it lightly at roughly chest height.
                  </li>
                  <li>
                    Shift your weight onto one foot, keeping your entire foot planted flat on the floor with your toes pointed straight ahead or slightly turned out.
                  </li>
                  <li>
                    Lift your non-working leg straight out in front of you with the knee locked and the foot hovering off the ground.
                  </li>
                  <li>
                    Brace your core, bend your standing knee, and sit your hips down and back into a deep single-leg squat while letting your knee track smoothly over your toes.
                  </li>
                  <li>
                    Lower all the way down until your hamstring rests against your calf (or as deep as you can go with your heel flat), using your hands only to stay balanced and control the descent.
                  </li>
                  <li>
                    Drive through your entire standing foot to stand back up, pulling with your arms as little as possible so your quad and glute do the heavy lifting.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps per leg for strength, or 8-12 reps per leg for hypertrophy/volume. Remember to train both legs evenly.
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
              Recommended Main Exercises: Bodyweight Squat, Split Squat, Bulgarian Split Squat, Box Pistol Squat
            </p>
            <p>
              Recommended Accessory Exercises: Ankle Dorsiflexion Mobilizations, Heel-Elevated Squat, Seated Leg Lifts, Slow Pistol Negatives
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Bodyweight Squat"
        name2="Split Squat"
        name3="Assisted Pistol Squat"
        name4="Pistol Squat"
        name5="Dragon Pistol Squat"
        link1="/tutorials/squat"
        link2="/tutorials/splitsquat"
        link3="/tutorials/assistedpistolsquat"
        link4="/tutorials/pistolsquat"
        link5="/tutorials/dragonpistolsquat"
        svg1="bw-squat"
        svg2="split-squat"
        svg3="assisted-pistol-squat"
        svg4="pistol-squat"
        svg5="dragon-pistol-squat"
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
                <li>Standing foot stays completely flat with heel planted on the floor</li>
                <li>Working knee tracks cleanly in line with the toes, not caving inward</li>
                <li>Non-working leg stays straight and hovering clear of the ground</li>
                <li>Arms provide minimal balance support rather than rowing your body up</li>
                <li>Controlled descent all the way to full depth without bouncing at the bottom</li>
                <li>Equal reps performed on both left and right legs</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Pulling yourself up mostly with your arms and turning it into a row</li>
                <li>Letting the standing heel peel off the floor at the bottom</li>
                <li>Allowing the working knee to collapse inward (knee valgus)</li>
                <li>Dropping uncontrolled into the bottom position</li>
                <li>Cutting depth short at parallel instead of training the full range of motion</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="assisted-pistol-squat" />
      <Footer />
    </>
  );
}
