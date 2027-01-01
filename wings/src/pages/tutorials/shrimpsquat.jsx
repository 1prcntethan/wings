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

export function ShrimpSquat() {
  return (
    <>
      <Navbar />
      <SkillHero title="shrimp squat" identifier="shrimp-squat" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Shrimp Squat")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Shrimp Squat")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Shrimp Squat")}
              </p>
              <p>High Strain Areas: Knees, Quads, Balance/Ankles</p>
            </div>
            <div className="overview-explanation">
              The Shrimp Squat is a harder, more quad-brutal cousin of the
              Pistol Squat. Instead of extending your free leg out in front of
              you as a counterbalance, you bend your back leg behind your body
              and hold your foot with one hand (or both hands for the advanced
              variation). Removing that forward counterbalance shifts your
              center of mass farther back, forcing you to lean forward while
              driving your front knee deep—which dramatically increases the
              torque on your front quad and removes the "rebound" people often
              steal at the bottom of a pistol squat. It is also friendlier on
              tight ankles and hip flexors than a pistol squat, making it a huge
              leg-strength builder once you can perform strict reps down to a
              soft pad or off an elevated block (the "elevated shrimp squat").
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Shrimp Squat
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Stand tall on your working leg with your foot flat and stable on the floor (place a thin foam pad or folded mat just behind your heel to protect your back knee).
                  </li>
                  <li>
                    Bend your non-working leg behind you and grab your rear foot or ankle with the same-side hand; extend your free arm forward for counterbalance (advanced athletes hold the rear foot with both hands).
                  </li>
                  <li>
                    Brace your core, hinge slightly forward at the hips to keep your center of mass over your midfoot, and begin bending your standing knee.
                  </li>
                  <li>
                    Lower slowly and under complete control until your rear knee gently kisses the floor or pad—do not let your rear toes touch down before your knee.
                  </li>
                  <li>
                    Pause for a brief moment at the bottom without resting your bodyweight onto the back knee.
                  </li>
                  <li>
                    Drive strongly through your entire front foot, pulling your torso upright as your front quad and glute extend you all the way back to standing.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps per leg for strength, or 8-12 reps per leg for hypertrophy/volume. Train both sides evenly.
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
              Recommended Main Exercises: Bulgarian Split Squat, Pistol Squat, Beginner Shrimp Squat (Not Holding Foot), Elevated Shrimp Squat (Standing on Block)
            </p>
            <p>
              Recommended Accessory Exercises: Reverse Nordic Curl, Sissy Squat, Slow Shrimp Negatives, Single-Leg Step-Downs
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Bulgarian Split Squat"
        name2="Pistol Squat"
        name3="Shrimp Squat"
        name4="Dragon Pistol Squat"
        name5="N/A"
        link1="/tutorials/bulgariansplitsquat"
        link2="/tutorials/pistolsquat"
        link3="/tutorials/shrimpsquat"
        link4="/tutorials/dragonpistolsquat"
        link5="#"
        svg1="bulgarian-split-squat"
        svg2="pistol-squat"
        svg3="shrimp-squat"
        svg4="dragon-pistol-squat"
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
                <li>Front foot stays firmly planted flat on the floor throughout the entire rep</li>
                <li>Rear knee touches down gently first while the rear foot stays elevated off the floor</li>
                <li>Controlled, smooth descent with zero slamming of the back knee into the ground</li>
                <li>Front knee tracks cleanly in line with the toes without caving inward</li>
                <li>Torso maintains a deliberate, braced forward lean over the standing midfoot</li>
                <li>Smooth, strict drive straight up without bouncing off the rear knee</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Dropping the rear toes onto the floor first and pushing off them for help</li>
                <li>Crashing the back knee hard into the floor at the bottom</li>
                <li>Letting the front heel lift off the floor or rolling onto the outside edge of the foot</li>
                <li>Letting the front knee collapse inward under fatigue</li>
                <li>Cutting depth halfway down instead of bringing the back knee all the way to the pad</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="shrimp-squat" />
      <Footer />
    </>
  );
}
