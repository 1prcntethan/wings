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

export function NinetyDegPU() {
  return (
    <>
      <Navbar />
      <SkillHero title="90 degree pu" identifier="ninety-deg-pu" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("90 Degree PU")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("90 Degree PU")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("90 Degree PU")}
              </p>
              <p>High Strain Areas: Shoulders, Wrists, Elbows, Lower Back</p>
            </div>
            <div className="overview-explanation">
              The 90 Degree Push-Up (often called the Hollow Back Press in gymnastics) is one of the ultimate bent-arm pushing skills in calisthenics. It seamlessly fuses three major skills into a single continuous rep: starting in a freestanding Handstand, lowering all the way down and forward into a horizontal 90 Degree Hold (bent-arm planche) hovering just inches above the floor, and then pressing powerfully back up into a full handstand without touching your feet down. Because your body rotates through a full 90-degree arc while suspended entirely on your hands, it requires elite front-delt and tricep pressing strength, rock-solid core tension (posterior pelvic tilt), and sharp handstand balance. Master both a clean 90 Degree Hold and multiple strict HSPUs first, then connect them with slow eccentrics and straddle 90 Degree PUs.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ 90 Degree PU
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Set your hands shoulder-width apart on the floor or parallettes (parallettes give extra clearance and ease wrist strain) and enter a controlled freestanding handstand.</li>
                  <li>Brace your core tightly into a posterior pelvic tilt (glutes squeezed, abs locked) and begin lowering as if performing an HSPU while leaning your shoulders steadily forward past your hands.</li>
                  <li>Keep your elbows tucked tightly toward your ribs as your body rotates smoothly from vertical toward horizontal.</li>
                  <li>Arrive in a controlled 90 Degree Hold (bent-arm planche) near the floor with your hands positioned down by your hips/waist, body straight and horizontal, and feet hovering cleanly off the ground.</li>
                  <li>Pause briefly under control—do not crash into the bottom or rest your elbows passively on your hip bones if aiming for strict reps.</li>
                  <li>Push explosively through your shoulders and triceps while driving your hips upward and back over your hands, reversing the arc smoothly into a locked-out freestanding handstand.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps for strength, or 8-12 reps for volume (use straddle 90 Degree PUs, slow handstand-to-90-degree eccentrics, or band assistance while building up).</li>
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
            <p>Recommended Main Exercises: 90 Degree Hold, HSPU, Deep HSPU, Straddle 90 Degree PU, Handstand-to-90-Degree Slow Negatives</p>
            <p>Recommended Accessory Exercises: Pseudo Push-up, Bent Arm Stand, Band-Assisted 90 Degree PU, Planche Lean</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="90 Degree Hold"
        name2="HSPU"
        name3="90 Degree PU"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/ninetydeghold"
        link2="/tutorials/hspu"
        link3="/tutorials/ninetydegpu"
        link4="#"
        link5="#"
        svg1="ninety-deg-hold"
        svg2="hspu"
        svg3="ninety-deg-pu"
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
                  <li>Starts and finishes in a controlled, locked-out freestanding handstand</li>
                  <li>Shoulders lean far forward during the descent so hands sit near the waist/hips at the bottom</li>
                  <li>Body holds a clean horizontal line in the 90 Degree Hold without feet touching the floor</li>
                  <li>Posterior pelvic tilt (tight glutes and braced abs) maintained throughout the transition</li>
                  <li>Elbows stay tucked close to the torso rather than flaring outward</li>
                  <li>Smooth, controlled arc up and down without reckless kipping</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Letting the hips pike sharply or sagging the lower back during the horizontal hold</li>
                  <li>Dropping quickly out of the handstand and crashing the feet or chest to the floor</li>
                  <li>Failing to lean forward enough, leaving the body stuck at a diagonal instead of true 90 degrees</li>
                  <li>Flaring the elbows wide during the press back to handstand</li>
                  <li>Relying on a massive leg whip instead of controlled shoulder pressing power</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="ninety-deg-pu" />
      <Footer />
    </>
  );
}
