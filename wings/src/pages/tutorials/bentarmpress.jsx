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

export function BentArmPress() {
  return (
    <>
      <Navbar />
      <SkillHero title="bent arm press to hs" identifier="bent-arm-press" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Bent Arm Press to HS")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Bent Arm Press to HS")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Bent Arm Press to HS")}
              </p>
              <p>High Strain Areas: Wrists, Shoulders, Elbows</p>
            </div>
            <div className="overview-explanation">
              The Bent Arm Press to Handstand (Bent Arm Press to HS) is a controlled strength entry into a handstand that removes the guesswork of kicking up. By bending your elbows as you lean your shoulders forward—similar to the bottom of a pike push-up or crow pose—you can stack your hips over your hands with far less hamstring and pike flexibility than a straight-arm press requires. From there, you lift your feet smoothly off the floor and press straight up into a vertical handstand. It sits right in the sweet spot between bent-arm vertical pushing (like Elevated Pike PU and HSPU) and straight-arm press mechanics, making it an essential skill for both balance control and shoulder pressing power.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Bent Arm Press to HS
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Place your hands shoulder-width apart on the floor or parallettes with fingers spread wide and slightly turned out for wrist comfort.</li>
                  <li>Walk your feet in close to your hands (either in a tight pike or a wide straddle) and rise high onto your tiptoes so your hips stack as far over your hands as possible.</li>
                  <li>Lean your shoulders forward past your wrists while bending your elbows backward at roughly 45 degrees (forming a triangle between your hands and head, just like a pike push-up).</li>
                  <li>Keep your core tightly braced and compress your hips upward until your toes become completely light and float off the ground without jumping.</li>
                  <li>Control your legs smoothly upward—either tucked, straddled, or piked—until your hips stack vertically over your shoulders.</li>
                  <li>Press powerfully through your shoulders and triceps to lock out your elbows into a straight, stacked handstand line.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps for strength, or 8-12 reps for hypertrophy/volume (use elevated feet or wall-assisted eccentrics to scale difficulty).</li>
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
            <p>Recommended Main Exercises: Elevated Pike PU, Crow Pose to Handstand, Wall-Assisted Bent Arm Press, Slow Bent-Arm Negatives</p>
            <p>Recommended Accessory Exercises: Pike Push-up, Bent Arm Stand, Seated Pike Compression Lifts, Wrist Extension Conditioning</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Pike Push-up"
        name2="Elevated Pike PU"
        name3="Bent Arm Press to HS"
        name4="Straight Arm Press to HS"
        name5="HSPU"
        link1="/tutorials/pikepu"
        link2="/tutorials/elevatedpikepu"
        link3="/tutorials/bentarmpress"
        link4="/tutorials/straightarmpress"
        link5="/tutorials/hspu"
        svg1="pike-pu"
        svg2="elevated-pike-pu"
        svg3="bent-arm-press"
        svg4="straight-arm-press"
        svg5="hspu"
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
                  <li>Hands are rooted actively with fingers gripping the floor for balance control</li>
                  <li>Shoulders lean forward over and slightly past the wrists before the feet lift</li>
                  <li>Elbows track backward at roughly 45 degrees rather than flaring out to the sides</li>
                  <li>Feet float off the floor smoothly through hip stacking and compression, not a jump</li>
                  <li>Core stays braced and glutes engage as the body opens into the vertical handstand</li>
                  <li>Full elbow lockout and shoulder elevation achieved at the top</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Hopping or kicking off the floor instead of pressing with control</li>
                  <li>Flaring the elbows wide to the sides during the press</li>
                  <li>Letting the hips stay behind the shoulders, making the legs feel impossibly heavy</li>
                  <li>Collapsing the head onto the floor at the bottom of the lean</li>
                  <li>Overarching the lower back (banana back) as you extend into the handstand</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="bent-arm-press" />
      <Footer />
    </>
  );
}
