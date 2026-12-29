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

export function FLTouch() {
  return (
    <>
      <Navbar />
      <SkillHero title="front lever touch" identifier="fl-touch" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Front Lever Touch")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Front Lever Touch")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Front Lever Touch")}
              </p>
              <p>High Strain Areas: Elbows, Bicep Tendon, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Front Lever Touch (or Touch Front Lever) sits at the peak of the
              horizontal pull skill tree. Unlike a standard straight-arm Front Lever
              where your lats carry most of the leverage, pulling your hips all the
              way to the bar and holding them there shifts enormous load onto your
              rear delts, rhomboids, mid-traps, and biceps—which is why simply holding
              longer straight-arm front levers isn't enough to unlock it. You need
              strong Full FL Rows, deep scapular retraction strength, and a solid
              false grip so you can keep your waist glued to the bar without letting
              your body drop.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Front Lever Touch
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Take a shoulder-width false grip on the bar (wrapping your wrists
                    slightly over the bar gives you the extra leverage needed to keep your
                    hips pressed into it).
                  </li>
                  <li>
                    Enter either by pulling explosively from a Full Front Lever (like a Full
                    FL Row) or by setting up at the top from an inverted hang/box and
                    lowering into the touch position.
                  </li>
                  <li>
                    Pull your waist/lower abdomen firmly against the bar so the bar sits
                    right at your center of gravity between your hips and belly button.
                  </li>
                  <li>
                    Retract and depress your scapula as hard as possible, keeping your
                    elbows pulled tight behind your torso.
                  </li>
                  <li>
                    Lock your core, glutes, and legs completely straight and together so
                    your entire body stays flat and horizontal while touching the bar.
                  </li>
                  <li>
                    Maintain steady pressure into the bar throughout the hold without
                    letting your hips drift away or sag downward.
                  </li>
                  <li>
                    Lower back down under control into a Full Front Lever or tuck out safely
                    instead of dropping off the bar.
                  </li>
                  <li>
                    To use this exercise effectively, perform holds at a difficulty where
                    you can hold the touch cleanly for at least 4-6 seconds (or 6-8 seconds
                    on regressions like Adv. Tuck, Half Lay, or band-assisted touches),
                    counting each hold as a set.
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
              Recommended Main Exercises: Full FL Row, Half Lay FL Touch, Adv. Tuck FL
              Touch, Band-Assisted FL Touch
            </p>
            <p>
              Recommended Accessory Exercises: Full Front Lever, Straddle FL Row,
              False Grip Rows, Rear Delt & Mid-Trap Retraction Work
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Inverted Row"
        name2="Full FL Row"
        name3="Front Lever Touch"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/invertedrow"
        link2="/tutorials/fullflrow"
        link3="/tutorials/fltouch"
        link4="#"
        link5="#"
        svg1="inverted-row"
        svg2="full-fl-row"
        svg3="fl-touch"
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
                <li>Waist/hips stay in direct contact with the bar throughout the hold</li>
                <li>
                  False grip used to keep the wrists over the bar and maximize top-range
                  leverage
                </li>
                <li>
                  Maximum scapular retraction and depression with elbows pulled tight
                  behind the torso
                </li>
                <li>Entire body forms a flat horizontal line parallel to the ground</li>
                <li>Legs completely straight, squeezed together, and toes pointed</li>
                <li>Abs and glutes engaged to prevent lower-back arching or hip sag</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Losing bar contact (hovering inches away from the bar)</li>
                <li>Piking the hips or bending the knees to shorten the lever</li>
                <li>Hips sagging below shoulder level</li>
                <li>Protracted or rounded shoulders at the top</li>
                <li>Resting the bar high up on the chest instead of near the hips/waist</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="fl-touch" />
      <Footer />
    </>
  );
}
