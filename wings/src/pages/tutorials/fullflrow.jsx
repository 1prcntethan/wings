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

export function FullFLRow() {
  return (
    <>
      <Navbar />
      <SkillHero title="full front lever row" identifier="full-fl-row" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Full FL Row")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Full FL Row")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Full FL Row")}
              </p>
              <p>High Strain Areas: Elbows, Bicep Tendon, Forearms</p>
            </div>
            <div className="overview-explanation">
              The Full Front Lever Row (also called the Full Front Lever Pull-up)
              takes the static Full Front Lever and turns it into a full-range dynamic
              row. Pulling your entire straight body horizontally to the bar demands
              massive lat, mid-back, rear delt, and bicep strength while your core and
              glutes fight to keep your hips from dropping or piking. Mastering this
              movement is the direct bridge between the static Full Front Lever and
              the Front Lever Touch, and having a solid 8-10 second Full Front Lever
              plus clean Straddle FL Rows first will make learning it far smoother.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Full FL Row
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Grip the bar shoulder-width apart (a slight false grip can help you pull
                    higher toward your waist at the top) and lock into a clean Full Front
                    Lever with completely straight arms.
                  </li>
                  <li>
                    Set your scapula depressed and neutral, squeeze your glutes and abs, and
                    keep your legs straight and together parallel to the ground.
                  </li>
                  <li>
                    Initiate the pull by driving your elbows down and back toward your hips
                    while retracting your shoulder blades hard.
                  </li>
                  <li>
                    Keep your entire body flat and horizontal as you pull your waist/lower
                    abdomen as close to the bar as possible—avoid piking your hips up to
                    fake height.
                  </li>
                  <li>
                    Pause briefly at the top of the row while keeping your chest open and
                    body parallel to the floor.
                  </li>
                  <li>
                    Lower back down slowly and with control until your elbows are fully
                    locked out in the starting Full Front Lever position before beginning
                    the next rep.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where
                    you can do 3-6 clean reps for strength (using resistance bands, Half Lay
                    FL Rows, or Straddle FL Rows if you aren't there yet), or 6-8 reps for
                    volume.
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
              Recommended Main Exercises: Full Front Lever, Straddle FL Row, Half Lay
              FL, Band-Assisted Full FL Row
            </p>
            <p>
              Recommended Accessory Exercises: Adv. Tuck FL Row, Weighted Pull-ups,
              Scapula Pull-up, Inverted Row
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Inverted Row"
        name2="Full Front Lever"
        name3="Full FL Row"
        name4="Front Lever Touch"
        name5="N/A"
        link1="/tutorials/invertedrow"
        link2="/tutorials/fullfl"
        link3="/tutorials/fullflrow"
        link4="/tutorials/fltouch"
        link5="#"
        svg1="inverted-row"
        svg2="full-fl"
        svg3="full-fl-row"
        svg4="fl-touch"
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
                <li>Straight arms & full elbow lockout at the bottom of every rep</li>
                <li>
                  Body stays completely flat and parallel to the ground from bottom to top
                </li>
                <li>Strong scapular retraction and depression as you pull toward the bar</li>
                <li>Elbows drive back toward the hips rather than flaring wide</li>
                <li>Waist/lower abdomen pulls all the way to (or close to) the bar</li>
                <li>Legs stay straight, squeezed together, with pointed toes</li>
                <li>Controlled eccentric lowering back to the full front lever</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Piking the hips or bending the knees to make the pull easier</li>
                <li>Half-repping and failing to lock out the arms at the bottom</li>
                <li>Letting the hips sag below shoulder height on the pull or descent</li>
                <li>Pulling the bar toward the chest instead of the waist/hips</li>
                <li>Using swing or kipping momentum from the legs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="full-fl-row" />
      <Footer />
    </>
  );
}
