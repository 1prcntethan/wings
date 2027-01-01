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

export function OAFlag() {
  return (
    <>
      <Navbar />
      <SkillHero title="oa flag" identifier="oa-flag" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("OA Flag")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("OA Flag")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("OA Flag")}
              </p>
              <p>High Strain Areas: Shoulders, Wrists, Obliques, Elbows</p>
            </div>
            <div className="overview-explanation">
              The One Arm Flag (OA Flag, or One-Arm Handstand Flag) is one of the most jaw-dropping shapes in advanced handbalancing. Starting from a controlled One Arm Handstand, you push your supporting shoulder slightly away from your hips and angle your entire torso and legs sideways—creating a dramatic tilted "flag" line where your lower leg drops close to horizontal while you remain balanced on a single hand. Unlike a vertical OAHS where stacking lets your bones do much of the work, tipping out into an OA Flag turns the hold into a heavy strength-balance hybrid that hammers your side deltoid, serratus anterior, and obliques simultaneously. Build a rock-solid straddle OAHS and practice two-arm flag shifts and wall flag slides before tilting out freestanding.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ OA Flag
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Kick up into a steady freestanding two-arm handstand, open into a wide straddle, and shift cleanly into a balanced One Arm Handstand over your supporting arm.</li>
                  <li>Lock your supporting elbow completely straight and push powerfully through your shoulder and serratus—never let the joint sink passively.</li>
                  <li>Keeping your torso square (avoid twisting your chest open), begin angling your hips and legs smoothly out to the side opposite your supporting hand while slightly counter-shifting your head and shoulder to keep your center of mass over your palm.</li>
                  <li>Extend your free arm cleanly along your upper side or overhead/out to the side to stabilize the lateral counterbalance.</li>
                  <li>Lower your legs into the flag line—starting with a straddle flag and progressing toward legs closer together or horizontal as your oblique and side-delt strength allows—while squeezing your obliques and glutes tightly.</li>
                  <li>Hold the line steadily with active finger pressure on the floor or cane, then pull your hips smoothly back toward vertical OAHS or return cleanly to two hands before coming down.</li>
                  <li>To use this exercise effectively, train quality holds at a difficulty where you can control the flag shape for 4-10 seconds per set (use two-arm flags, fingertip-assisted flags, or wall flag slides while building up). Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: OAHS (Straddle & Full), Two-Arm Handstand Flag, Fingertip-Assisted OA Flag, Wall Flag Slides</p>
            <p>Recommended Accessory Exercises: Assisted OAHS, Side Plank Variations / Weighted Oblique Work, One-Arm Shoulder Elevation Shrugs, Wrist Strengthening</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Assisted OAHS"
        name2="OAHS"
        name3="OA Flag"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/assistedoahs"
        link2="/tutorials/oahs"
        link3="/tutorials/oaflag"
        link4="#"
        link5="#"
        svg1="assisted-oahs"
        svg2="oahs"
        svg3="oa-flag"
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
                  <li>Supporting arm stays completely locked straight with active shoulder and serratus push</li>
                  <li>Torso stays square to the front rather than twisting open toward the ceiling or floor</li>
                  <li>Center of mass remains directly over the supporting hand through clean lateral counterbalance</li>
                  <li>Obliques, abs, and glutes stay maximally braced to hold the angled leg line</li>
                  <li>Legs remain straight with pointed toes and controlled spacing</li>
                  <li>Controlled entry from OAHS and safe return back to vertical or two hands</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Collapsing into the supporting shoulder joint instead of actively pushing tall</li>
                  <li>Twisting the hips or chest open to dodge the oblique demand</li>
                  <li>Bending the supporting elbow under the heavy lateral load</li>
                  <li>Dropping too far sideways too fast and losing center of mass off the base hand</li>
                  <li>Bending the knees or letting the legs go slack mid-hold</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="oa-flag" />
      <Footer />
    </>
  );
}
