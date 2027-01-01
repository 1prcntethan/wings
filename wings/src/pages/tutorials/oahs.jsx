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

export function OAHS() {
  return (
    <>
      <Navbar />
      <SkillHero title="oahs" identifier="oahs" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("OAHS")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("OAHS")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("OAHS")}
              </p>
              <p>High Strain Areas: Wrists, Shoulders, Elbows</p>
            </div>
            <div className="overview-explanation">
              The One Arm Handstand (OAHS) is one of the most iconic balance-strength skills in all of calisthenics and handbalancing. Unlike pure strength statics where pushing harder gets you closer, the OAHS rewards millimeter-level alignment, calm breathing, and thousands of quality reps of weight-transfer practice. When your hip and shoulder stack precisely over your supporting hand, your skeleton carries most of the load while your upper traps, deltoids, obliques, and forearm muscles make constant micro-adjustments to keep you upright. Most handbalancers unlock their first solid holds in a deep straddle position (which gives a wider margin for error) before working toward the straight-body full OAHS and shape transitions.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ OAHS
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Enter a calm, locked-in freestanding two-arm handstand and open into a wide, crisp straddle (or straight/figa shape once advanced).</li>
                  <li>Push tall through your supporting shoulder (maximal elevation) and shift your hips smoothly sideways until your center of mass sits directly over your supporting hand.</li>
                  <li>Lighten your free hand progressively onto a single fingertip—only lift it off the floor once you feel genuinely weightless and balanced over the base arm.</li>
                  <li>Slowly peel the free hand away from the floor and extend it out to the side (or down along your thigh) as a calm counterbalance without jerking your shoulders.</li>
                  <li>Keep your supporting elbow locked straight, your fingers actively gripping the floor/cane for micro-corrections, and your gaze fixed steadily near your supporting hand.</li>
                  <li>Breathe calmly while holding the line; when ending the hold, place your free hand back down softly with control rather than crashing out.</li>
                  <li>To use this exercise effectively, train quality holds at a difficulty where you can balance for 5-15+ seconds per set (or clean 3-5 second lifts when first unlocking). Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: Assisted OAHS (1-Finger & Block Drills), Straddle OAHS Liftoffs, Handstand Cane Balance Work, Wall-Assisted One-Arm Holds</p>
            <p>Recommended Accessory Exercises: Handstand (60s+ Straight & Straddle), Side-to-Side Weight Shifts, One-Arm Shoulder Shrugs, Wrist Prehab & Mobility</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Handstand"
        name2="Assisted OAHS"
        name3="OAHS"
        name4="OA Flag"
        name5="N/A"
        link1="/tutorials/handstand"
        link2="/tutorials/assistedoahs"
        link3="/tutorials/oahs"
        link4="/tutorials/oaflag"
        link5="#"
        svg1="handstand"
        svg2="assisted-oahs"
        svg3="oahs"
        svg4="oa-flag"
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
                  <li>Supporting arm stays completely straight with full shoulder elevation (pushing tall)</li>
                  <li>Center of mass is stacked cleanly over the supporting palm and knuckles</li>
                  <li>Free arm lifts off smoothly without jerking or twisting the torso</li>
                  <li>Legs stay locked, pointed, and actively engaged in the chosen shape (straddle or full)</li>
                  <li>Gaze remains steady on a fixed point near the base hand</li>
                  <li>Clean, controlled entry and exit back onto two hands</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Ripping the free hand off the floor before the weight shift is stacked, causing an instant fall</li>
                  <li>Letting the supporting shoulder collapse downward or bending the elbow</li>
                  <li>Twisting the chest and hips sideways out of alignment</li>
                  <li>Flailing the free arm or legs wildly to rescue balance</li>
                  <li>Neglecting the non-dominant arm and creating severe wrist/shoulder asymmetry</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="oahs" />
      <Footer />
    </>
  );
}
