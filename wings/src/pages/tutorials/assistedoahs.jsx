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

export function AssistedOAHS() {
  return (
    <>
      <Navbar />
      <SkillHero title="assisted oahs" identifier="assisted-oahs" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Assisted OAHS")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Assisted OAHS")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Assisted OAHS")}
              </p>
              <p>High Strain Areas: Wrists, Shoulders, Elbows</p>
            </div>
            <div className="overview-explanation">
              The Assisted One Arm Handstand (Assisted OAHS) is where the real one-arm handstand journey begins. Moving from a two-arm handstand to balancing on a single hand isn't just about lifting one hand off the floor—it requires learning how to shift your entire center of mass directly over your supporting shoulder and hand while keeping your shoulder forcefully elevated and stacked. Using progressive assistance—starting with a wide straddle weight shift onto fingertips, then fewer fingers, then a single finger on a raised yoga block, or light wall contact—lets your nervous system, wrist, and supporting shoulder adapt safely to carrying nearly 100% of your bodyweight on one arm. Always practice both sides evenly from day one.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Assisted OAHS
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Kick up into a solid freestanding two-arm handstand (or set up lightly near a wall) and open your legs into a wide, active straddle—straddling lowers your center of mass and makes side-to-side balance much easier to control.</li>
                  <li>Push tall through your supporting shoulder (full scapular elevation) and shift your hips sideways smoothly until your weight stacks directly over your supporting hand and wrist.</li>
                  <li>Keep your gaze fixed steadily on a single point near your supporting hand and maintain tight core and oblique tension so your torso does not twist.</li>
                  <li>Gradually lighten your non-supporting arm: walk it slightly out to the side onto all five fingertips, then progress over weeks to three fingers, two fingers, and finally a single fingertip (or rest it on an elevated block).</li>
                  <li>Hold the stacked, balanced position cleanly while making tiny micro-corrections through the supporting hand and fingers—treat the assisting hand strictly as a light stabilizer, not a crutch.</li>
                  <li>Shift smoothly back to both hands with control before coming down, and repeat on the opposite arm.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can hold for 8-16 seconds per set on each arm for strength and balance endurance. Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: Straddle Handstand Weight Shifts, Fingertip Assisted OAHS (5 → 3 → 1 Finger), Elevated Block Assisted OAHS, Wall-Assisted One-Arm Shrugs & Holds</p>
            <p>Recommended Accessory Exercises: Handstand (60s+ Solid Hold), Straddle Handstand, Shoulder Elevation Shrugs in Handstand, Wrist & Forearm Conditioning</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Handstand"
        name2="HSPU"
        name3="Assisted OAHS"
        name4="OAHS"
        name5="OA Flag"
        link1="/tutorials/handstand"
        link2="/tutorials/hspu"
        link3="/tutorials/assistedoahs"
        link4="/tutorials/oahs"
        link5="/tutorials/oaflag"
        svg1="handstand"
        svg2="hspu"
        svg3="assisted-oahs"
        svg4="oahs"
        svg5="oa-flag"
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
                  <li>Supporting arm is completely locked straight with the shoulder pushed tall (fully elevated)</li>
                  <li>Center of mass (hips and torso) shifts cleanly over the supporting hand rather than staying centered between both arms</li>
                  <li>Legs stay active and controlled in a wide straddle (or chosen shape) with zero twisting</li>
                  <li>Assisting hand uses the lightest possible fingertip contact strictly for balance</li>
                  <li>Eyes stay locked on a fixed spot near the supporting hand</li>
                  <li>Both left and right arms receive equal practice volume</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Dumping weight back onto the assisting hand instead of truly stacking over the working arm</li>
                  <li>Letting the supporting shoulder sink/collapse toward the floor instead of pushing tall</li>
                  <li>Bending the supporting elbow under the single-arm load</li>
                  <li>Twisting the hips or torso open away from the supporting side</li>
                  <li>Rushing to rip the assisting hand off the floor before the weight shift is genuinely balanced</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="assisted-oahs" />
      <Footer />
    </>
  );
}
