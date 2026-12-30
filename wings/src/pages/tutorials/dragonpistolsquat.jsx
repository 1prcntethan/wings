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

export function DragonPistolSquat() {
  return (
    <>
      <Navbar />
      <SkillHero title="dragon pistol squat" identifier="dragon-pistol-squat" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Dragon Pistol Squat")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Dragon Pistol Squat")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Dragon Pistol Squat")}
              </p>
              <p>High Strain Areas: Knees, Hips, Ankles</p>
            </div>
            <div className="overview-explanation">
              The Dragon Pistol Squat (often called the Dragon Squat) is the
              hardest and flashiest leg skill on the WINGS skill list. Instead
              of holding your free leg out in front like a standard Pistol
              Squat, you thread your non-working leg behind your standing leg
              and extend it out to the opposite side while squatting all the way
              down into a twisted, compact bottom position. That cross-behind
              leg position creates an extreme demand on hip internal and
              external rotation, thoracic rotation, ankle dorsiflexion, and
              unilateral quad strength at deep flexion—all while keeping your
              center of gravity balanced over one foot. Make sure you already
              own clean, comfortable Pistol Squats and solid hip mobility before
              chasing full reps, and start with elevated surfaces or light hand
              assistance to groove the movement path safely.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Dragon Pistol Squat
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Stand tall on your working leg with your foot flat and planted firmly on the floor (standing on a slightly elevated box can give your trailing leg extra clearance while learning).
                  </li>
                  <li>
                    Lift your non-working leg and sweep it behind your standing leg, threading the back knee cleanly behind your standing calf while rotating your hips and torso slightly toward the working side.
                  </li>
                  <li>
                    Extend your arms out to the sides or slightly forward for balance, and brace your core tightly.
                  </li>
                  <li>
                    Begin bending your standing knee, sinking down and keeping your working-side shoulder/armpit stacked close over your working knee to stay balanced over your foot.
                  </li>
                  <li>
                    Lower all the way down under control until your back leg extends straight out to the opposite side just above the floor—without letting your trailing foot or knee rest on the ground.
                  </li>
                  <li>
                    Pause briefly at full depth with your standing heel flat, then drive hard through your whole working foot while keeping your knee aligned over your toes to stand smoothly back up.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps per leg for strength, or 8-12 reps per leg for hypertrophy/volume. Always train both sides evenly.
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
              Recommended Main Exercises: Pistol Squat, Assisted Dragon Pistol Squat (Using Pole/Rings), Elevated Dragon Pistol Squat, Curtsy Squat / Cossack Squat
            </p>
            <p>
              Recommended Accessory Exercises: 90/90 Hip Rotations, Pigeon Stretch, Ankle Dorsiflexion Mobilizations, Dragon Hip Abductions
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Assisted Pistol Squat"
        name2="Pistol Squat"
        name3="Dragon Pistol Squat"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/assistedpistolsquat"
        link2="/tutorials/pistolsquat"
        link3="/tutorials/dragonpistolsquat"
        link4="#"
        link5="#"
        svg1="assisted-pistol-squat"
        svg2="pistol-squat"
        svg3="dragon-pistol-squat"
        svg4="NA"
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
                <li>Standing foot stays completely flat with the heel rooted on the floor</li>
                <li>Working knee tracks cleanly in line with the toes without twisting painfully</li>
                <li>Trailing leg threads behind the standing leg and hovers clear of the floor at full depth</li>
                <li>Working-side torso stays stacked close over the standing knee for balance</li>
                <li>Smooth, controlled descent and ascent with no bouncing at the bottom</li>
                <li>Equal mobility and strength work performed on both left and right legs</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Standing heel lifting off the floor or collapsing onto the inner arch of the foot</li>
                <li>Letting the trailing foot or knee rest on the ground to carry bodyweight</li>
                <li>Forcing knee twist when hip mobility is actually the limiting factor</li>
                <li>Dropping quickly into the bottom position instead of controlling the eccentric</li>
                <li>Flailing the arms wildly or hopping the standing foot to stay upright</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="dragon-pistol-squat" />
      <Footer />
    </>
  );
}
