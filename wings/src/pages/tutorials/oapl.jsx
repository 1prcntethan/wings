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

export function OAPL() {
  return (
    <>
      <Navbar />
      <SkillHero title="one arm planche" identifier="oapl" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("One Arm Planche")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("One Arm Planche")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("One Arm Planche")}
              </p>
              <p>High Strain Areas: Wrists, Bicep Tendon, Shoulders, Elbows</p>
            </div>
            <div className="overview-explanation">
              The One Arm Planche is one of the rarest skills in calisthenics.
              It is not simply a Full Planche with one hand lifted off the
              floor; because all your weight sits on one hand, you have to shift
              your center of mass laterally over that supporting arm while
              fighting heavy rotational forces with your obliques, core, and
              shoulder stabilizers. Most athletes build a rock-solid Full
              Planche first, then train unilateral weight shifts,
              fingertip-assisted holds, and straddle one-arm variations before
              working toward a clean legs-together hold.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ One Arm Planche
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Start in a strong Full Planche (or Straddle Planche when
                    first learning) on the floor or a sturdy parallette, with
                    your supporting hand firmly rooted and fingers spread.
                  </li>
                  <li>
                    Lock your supporting elbow completely straight, keep your
                    shoulder packed (protracted and depressed), and brace your
                    entire core and obliques.
                  </li>
                  <li>
                    Gradually shift your center of mass laterally and forward
                    directly over your supporting hand so the opposite hand
                    becomes light.
                  </li>
                  <li>
                    Transition the free hand to fingertip support first (for
                    assisted practice), then lift it completely off the ground
                    and extend it out for counterbalance.
                  </li>
                  <li>
                    Keep your chest and hips as square to the ground as
                    possible. A slight lateral shift is physically required to
                    balance over one hand, but avoid rolling sideways into a
                    flag.
                  </li>
                  <li>
                    Engage your obliques, glutes, and legs hard to stop your
                    free-side hip from dropping or twisting.
                  </li>
                  <li>
                    Exit cleanly by placing your free hand back down before
                    lowering out of the hold.
                  </li>
                  <li>
                    To use this exercise effectively, build unilateral tolerance
                    gradually with assisted holds and weight shifts where you
                    can maintain clean control for at least 5-8 seconds,
                    counting each hold as a set. Respect joint fatigue and avoid
                    spamming max attempts.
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
              Recommended Main Exercises: Full Planche, One-Arm Weight Shifts,
              Fingertip-Assisted One Arm Planche, One Arm Straddle Planche
            </p>
            <p>
              Recommended Accessory Exercises: Straddle Planche, Full Planche
              PU, One-Arm Planche Leans, Oblique/Anti-Rotation Core Work
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Push-up"
        name2="Full Planche"
        name3="One Arm Planche"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/pushup"
        link2="/tutorials/fullpl"
        link3="/tutorials/oapl"
        link4="#"
        link5="#"
        svg1="push-up"
        svg2="full-pl"
        svg3="oapl"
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
                <li>Supporting arm is completely straight with a locked elbow</li>
                <li>
                  Active scapular protraction and depression on the supporting
                  shoulder
                </li>
                <li>Center of mass stacked cleanly over the supporting hand</li>
                <li>
                  Chest and hips stay mostly square to the ground (minimal
                  flagging)
                </li>
                <li>Body held horizontal and parallel to the floor</li>
                <li>Obliques, abs, and glutes braced tightly against twisting</li>
                <li>
                  Legs straight and active (straddled for intermediate
                  variations, together for full)
                </li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bent supporting arm</li>
                <li>
                  Heavy flagging (rolling torso and hips sideways into a
                  side-plank angle)
                </li>
                <li>Collapsed or shrugging supporting shoulder</li>
                <li>Free-side hip dropping far below the supporting side</li>
                <li>Arched lower back or bent knees</li>
                <li>
                  Resting torso/ribs onto the supporting arm (turning it into an
                  elbow lever)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="oapl" />
      <Footer />
    </>
  );
}
