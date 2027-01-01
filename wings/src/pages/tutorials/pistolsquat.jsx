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

export function PistolSquat() {
  return (
    <>
      <Navbar />
      <SkillHero title="pistol squat" identifier="pistol-squat" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Pistol Squat")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Pistol Squat")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Pistol Squat")}
              </p>
              <p>High Strain Areas: Knees, Ankles, Lower Back</p>
            </div>
            <div className="overview-explanation">
              The Pistol Squat is the signature milestone of calisthenics leg
              training. Squatting your entire bodyweight on a single leg through
              a full ass-to-grass range of motion requires three things working
              together: serious unilateral quad and glute strength, deep ankle
              dorsiflexion so your heel stays flat, and active hip-flexor
              compression to keep the non-working leg straight and off the
              ground. Many athletes actually have the leg strength for a pistol
              squat months before they have the ankle mobility or balance to
              stay upright—using a small heel elevation (like a weight plate or
              slant board) or holding a light counterbalance weight out front
              during practice can bridge that gap quickly.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Pistol Squat
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Stand tall on one leg with your entire foot rooted firmly into the floor (spread your toes and maintain a tripod contact through heel, big toe, and pinky toe).
                  </li>
                  <li>
                    Extend your non-working leg straight out in front of you with the knee locked and toes pointed or pulled slightly back, hovering just above the floor.
                  </li>
                  <li>
                    Reach both arms straight out in front of your chest to act as a natural counterbalance.
                  </li>
                  <li>
                    Brace your core, bend your standing knee forward over your toes, and lower your hips smoothly all the way down until your hamstring contacts your calf.
                  </li>
                  <li>
                    Maintain control at the very bottom without collapsing onto your heel or letting your non-working foot touch the floor—slight natural rounding of the lower back at full depth is normal, but stay tight.
                  </li>
                  <li>
                    Drive forcefully through your entire planted foot, keeping your standing knee aligned over your toes, and stand all the way back up to full lock-out.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps per leg for strength, or 8-12 reps per leg for hypertrophy/volume. Match reps evenly on both sides.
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
              Recommended Main Exercises: Assisted Pistol Squat, Bulgarian Split Squat, Elevated Pistol Squat (Standing on Box), Counterbalance Pistol Squat
            </p>
            <p>
              Recommended Accessory Exercises: Ankle Dorsiflexion Mobilizations, Heel-Elevated Squat, Seated Pike Leg Lifts, Slow Pistol Negatives
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Bulgarian Split Squat"
        name2="Assisted Pistol Squat"
        name3="Pistol Squat"
        name4="Shrimp Squat"
        name5="Dragon Pistol Squat"
        link1="/tutorials/bulgariansplitsquat"
        link2="/tutorials/assistedpistolsquat"
        link3="/tutorials/pistolsquat"
        link4="/tutorials/shrimpsquat"
        link5="/tutorials/dragonpistolsquat"
        svg1="bulgarian-split-squat"
        svg2="assisted-pistol-squat"
        svg3="pistol-squat"
        svg4="shrimp-squat"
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
                <li>Standing foot remains completely flat with the heel glued to the floor</li>
                <li>Working knee tracks cleanly forward over the toes with zero inward collapse</li>
                <li>Free leg stays straight and hovering above the floor throughout the entire rep</li>
                <li>Arms reach forward steadily for counterbalance without flailing</li>
                <li>Full depth achieved with a smooth, controlled descent and no bottom bounce</li>
                <li>Even strength and rep count trained on both left and right legs</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Standing heel peeling up off the floor due to tight ankles or rushing the descent</li>
                <li>Working knee caving sharply inward (valgus) when driving out of the hole</li>
                <li>Letting the extended leg bend heavily or drag along the ground</li>
                <li>Dropping rapidly into the bottom and rebounding off your knee joint</li>
                <li>Twisting your torso sideways or tipping backward onto your butt</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="pistol-squat" />
      <Footer />
    </>
  );
}
