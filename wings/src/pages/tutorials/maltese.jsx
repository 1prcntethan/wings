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

export function Maltese() {
  return (
    <>
      <Navbar />
      <SkillHero title="maltese" identifier="maltese" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Maltese")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Maltese")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Maltese")}
              </p>
              <p>High Strain Areas: Bicep Tendon, Shoulders, Wrists, Elbows</p>
            </div>
            <div className="overview-explanation">
              The Maltese (originally a gymnastics rings element, now also
              trained on the floor and parallettes) is one of the hardest
              straight-arm skills in calisthenics. Unlike a wide planche where
              your shoulders stay stacked well above your hands, a true Maltese
              lowers your chest and shoulders down to hand/wrist level with your
              locked arms angled out wide (roughly 45 degrees from your torso).
              That extreme leverage shifts huge load onto your upper chest,
              front delts, and distal bicep tendons, so a strong Full Planche
              and dedicated straight-arm conditioning are essential before
              starting.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Maltese
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Place your hands much wider than shoulder-width on the floor
                    (fingers turned out wide or back to protect the wrists), on
                    wide parallettes, or on gymnastics rings.
                  </li>
                  <li>
                    Lock your elbows completely straight with your biceps/elbow
                    pits rotated forward and upward.
                  </li>
                  <li>
                    Set your scapula in a strong neutral to slightly protracted
                    position (not collapsed/retracted, and not overly rounded
                    like a tuck planche) with shoulders depressed.
                  </li>
                  <li>
                    Lean far forward until your hands sit beside your
                    waist/lower chest, forming roughly a 45 degree angle between
                    your arms and your torso.
                  </li>
                  <li>
                    Lower your torso so your shoulders and body line sit level
                    with your hands/wrists, rather than staying high like a
                    regular planche.
                  </li>
                  <li>
                    Squeeze your glutes, abs, and legs completely straight and
                    together, lifting into a flat horizontal line hovering just
                    above the ground (or level with the rings).
                  </li>
                  <li>
                    Hold with full-body tension, then lower out slowly and with
                    control to protect your bicep tendons and shoulders.
                  </li>
                  <li>
                    To use this exercise effectively, build up with Maltese
                    leans, dumbbell Maltese presses, band-assisted holds, and
                    Straddle Maltese holds where you can maintain clean form for
                    at least 6-8 seconds, counting each hold as a set.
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
              Recommended Main Exercises: Full Planche, Maltese Leans, Straddle
              Maltese, Band-Assisted Maltese
            </p>
            <p>
              Recommended Accessory Exercises: Dumbbell Maltese Presses
              (light/progressive), Wide Planche Leans, Ring Support Holds (RTO),
              Straight-Arm Bicep Tendon Conditioning
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Push-up"
        name2="Full Planche"
        name3="Maltese"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/pushup"
        link2="/tutorials/fullpl"
        link3="/tutorials/maltese"
        link4="#"
        link5="#"
        svg1="push-up"
        svg2="full-pl"
        svg3="maltese"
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
                <li>Completely straight arms & locked elbows</li>
                <li>
                  Hands placed wide beside the waist/hips, arms angled roughly
                  45 degrees from the torso
                </li>
                <li>
                  Body and shoulders held down at hand/wrist level (not high
                  above the hands)
                </li>
                <li>
                  Neutral to slightly protracted scapula with shoulders
                  depressed
                </li>
                <li>
                  Body completely flat and parallel to the ground from head to
                  toes
                </li>
                <li>Legs straight, squeezed together, and toes pointed</li>
                <li>Abs and glutes locked tight with no lower-back arch</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bent elbows</li>
                <li>
                  Shoulders sitting way above hand height (doing a wide planche
                  instead of a Maltese)
                </li>
                <li>
                  Collapsed/retracted scapula or shrugging shoulders up to ears
                </li>
                <li>High/piked hips or sagging lower body</li>
                <li>Arched lower back (banana back)</li>
                <li>Hands placed too narrow or wrists forced into painful angles</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="maltese" />
      <Footer />
    </>
  );
}
