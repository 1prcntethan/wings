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

export function StraightArmPress() {
  return (
    <>
      <Navbar />
      <SkillHero title="straight arm press to hs" identifier="straight-arm-press" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Straight Arm Press to HS")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Straight Arm Press to HS")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Straight Arm Press to HS")}
              </p>
              <p>High Strain Areas: Wrists, Shoulders, Bicep Tendons</p>
            </div>
            <div className="overview-explanation">
              The Straight Arm Press to Handstand is one of the most graceful and respected strength-mobility skills in calisthenics. Unlike the Bent Arm Press, your elbows stay 100% locked from the moment your toes leave the floor until you hit a vertical handstand. Because you cannot bend your arms to shorten the lever, success depends equally on two things: active pancake/pike flexibility so your hips can stack directly over your wrists before takeoff, and straight-arm shoulder flexion strength to smoothly elevate your legs overhead. Most athletes unlock the straddle press first (since straddling the legs brings the hips closer to the hands), then progress to the stricter pike press and stalder press.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Straight Arm Press to HS
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Start standing in a deep forward fold (straddle or pike) with your palms planted flat on the floor shoulder-width apart and your elbows completely locked straight.</li>
                  <li>Walk your feet as close to your hands as your flexibility allows and rise high onto the very tips of your toes.</li>
                  <li>Protract and push down firmly through your shoulders while leaning forward slightly past your wrists until your hips stack almost directly above your hands.</li>
                  <li>Compress your core and hip flexors hard so your feet float cleanly off the floor without any hop, momentum, or elbow bend.</li>
                  <li>Sweep your legs smoothly wide and upward (for a straddle press) or straight up together (for a pike press) while keeping your arms completely locked and actively pushing the floor away.</li>
                  <li>Once your hips stack over your shoulders, bring your legs together, squeeze your glutes, and finish in a tall, elevated handstand line.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps for strength, or 8-12 reps for volume (use box-elevated presses, slow straight-arm eccentrics, or band-assisted presses to stay in range).</li>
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
            <p>Recommended Main Exercises: Bent Arm Press to HS, Box-Elevated Straight Arm Press, Slow Straight-Arm Press Negatives, Chest-to-Wall Press Eccentrics</p>
            <p>Recommended Accessory Exercises: Seated Pike & Straddle Compression Lifts, Pancake Stretch, Planche Lean, Skin the Cat / Straight-Arm Pulling</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Elevated Pike PU"
        name2="Bent Arm Press to HS"
        name3="Straight Arm Press to HS"
        name4="HSPU"
        name5="90 Degree PU"
        link1="/tutorials/elevatedpikepu"
        link2="/tutorials/bentarmpress"
        link3="/tutorials/straightarmpress"
        link4="/tutorials/hspu"
        link5="/tutorials/ninetydegpu"
        svg1="elevated-pike-pu"
        svg2="bent-arm-press"
        svg3="straight-arm-press"
        svg4="hspu"
        svg5="ninety-deg-pu"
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
                  <li>Elbows remain completely locked straight from start to finish</li>
                  <li>Hips stack high over the wrists before the toes leave the floor</li>
                  <li>Feet float smoothly off the ground with zero hop or kick</li>
                  <li>Shoulders push actively into the floor throughout the entire lift</li>
                  <li>Legs move smoothly and symmetrically into the vertical handstand</li>
                  <li>Controlled tempo on both the press up and the negative back down</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Bending the elbows at liftoff (turning it into a bent-arm press)</li>
                  <li>Jumping or bouncing off the toes to get the hips up</li>
                  <li>Leaning far too forward into a planche because hip flexibility is lacking</li>
                  <li>Allowing the hips to sag behind the hands so the legs never lighten</li>
                  <li>Losing handstand balance at the top and immediately falling out of the line</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="straight-arm-press" />
      <Footer />
    </>
  );
}
