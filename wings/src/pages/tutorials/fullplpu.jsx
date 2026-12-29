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

export function FullPLPU() {
  return (
    <>
      <Navbar />
      <SkillHero title="full planche pushup" identifier="full-pl-pu" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Full Planche PU")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Full Planche PU")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Full Planche PU")}
              </p>
              <p>High Strain Areas: Wrists, Bicep Tendon, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Full Planche Pushup is one of the strongest dynamic pushing
              feats in calisthenics. Unlike a static hold, you have to control
              the descent with legs together and zero hip drop, then generate
              enough front delt, upper chest, and triceps force to press your
              entire horizontal body back into a locked-out full planche. Expect
              to need a very comfortable Full Planche hold and clean Straddle
              Planche Pushups before tackling these.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Full Planche Pushup
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Start in a stable, locked-out Full Planche on the floor
                    (hands turned out ~45 degrees) or on parallettes, with
                    scapula protracted and depressed.
                  </li>
                  <li>
                    Keep your legs squeezed together, knees locked, toes
                    pointed, and body completely flat.
                  </li>
                  <li>
                    Slowly bend your elbows to lower your body, keeping your
                    elbows tight to your sides while holding your forward
                    shoulder lean.
                  </li>
                  <li>
                    Descend to at least a 90 degree elbow bend (chest/shoulders
                    near hand level) without letting your feet touch down or
                    your hips pike up.
                  </li>
                  <li>
                    Drive powerfully through your hands to press back up in the
                    same forward-leaning path, maintaining a rigid body line
                    from shoulders to toes.
                  </li>
                  <li>
                    Finish every rep with full elbow lockout and scapular
                    protraction before starting the next rep.
                  </li>
                  <li>
                    To use this exercise effectively, train in the 2-5 rep range
                    for pure strength once unlocked, or use band-assisted reps
                    and slow full planche pushup negatives to build up to your
                    first clean working sets.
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
              Recommended Main Exercises: Full Planche, Straddle Planche PU,
              Band-Assisted Full Planche PU, Pseudo Push-up
            </p>
            <p>
              Recommended Accessory Exercises: 90 Degree Hold, HSPU, Weighted
              Dips, Scapular Push-ups
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Push-up"
        name2="Straddle Planche PU"
        name3="Full Planche PU"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/pushup"
        link2="/tutorials/straddleplpu"
        link3="/tutorials/fullplpu"
        link4="#"
        link5="#"
        svg1="push-up"
        svg2="straddle-pl-pu"
        svg3="full-pl-pu"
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
                <li>
                  Full elbow lockout and scapular protraction at the top of each
                  rep
                </li>
                <li>Controlled descent to at least a 90 degree elbow bend</li>
                <li>Elbows stay tucked close to your torso throughout the press</li>
                <li>Forward lean is maintained from top to bottom and back up</li>
                <li>
                  Body stays flat and horizontal with legs straight and squeezed
                  together
                </li>
                <li>Core and glutes stay tight so the lower back doesn't arch</li>
                <li>
                  Hands placed shoulder-width apart, turned ~45 degrees on floor
                  or neutral on parallettes
                </li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Incomplete lockout or dropping protraction at the top</li>
                <li>Shallow range of motion (barely bending elbows)</li>
                <li>Flared elbows during the push</li>
                <li>Piking hips up to make the press easier</li>
                <li>
                  Sagging hips, arched lower back, or legs separating mid-rep
                </li>
                <li>Kipping or swinging legs for momentum</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="full-pl-pu" />
      <Footer />
    </>
  );
}
