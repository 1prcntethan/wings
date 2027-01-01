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

export function FullPL() {
  return (
    <>
      <Navbar />
      <SkillHero title="full planche" identifier="full-pl" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Full Planche")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Full Planche")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Full Planche")}
              </p>
              <p>High Strain Areas: Wrists, Bicep Tendon, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Full Planche is the iconic push goal in calisthenics. With
              your legs squeezed together and fully extended, the lever arm is
              at its longest, putting extreme demand on your anterior deltoids,
              upper chest, serratus, bicep tendons, and core. For a complete
              roadmap from beginner to full hold, check out the{" "}
              <Link to="/training/plancheguide" className="link-text">
                Planche Guide
              </Link>
              .
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Full Planche
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Place your hands shoulder-width apart on the floor (turned
                    out around 45 degrees) or on parallettes.
                  </li>
                  <li>
                    Lock your elbows completely straight, rotate your
                    biceps/elbow pits forward, and push hard into the ground to
                    protract and depress your scapula.
                  </li>
                  <li>
                    Enter either by leaning forward from a straight-body planche
                    lean until your feet float off, by extending out of a Half
                    Lay or Straddle Planche, or by lowering smoothly from a
                    handstand.
                  </li>
                  <li>
                    Shift your shoulders far ahead of your wrists so your hands
                    sit directly under your center of mass (around
                    hip/belly-button level).
                  </li>
                  <li>
                    Squeeze your legs completely together with knees locked and
                    toes pointed, holding your entire body in one flat
                    horizontal line parallel to the ground.
                  </li>
                  <li>
                    Engage your abs and glutes with a slight posterior pelvic
                    tilt so your lower back stays flat and your hips stay level
                    with your shoulders.
                  </li>
                  <li>
                    Come down with control instead of collapsing onto your feet.
                  </li>
                  <li>
                    To use this exercise effectively, perform holds at a
                    difficulty where you can hold them for at least 6-8 seconds,
                    counting each hold as a set. While building up from 2-3
                    second holds, rely on Half Lay Planche, Straddle Planche,
                    negatives, and resistance bands for main working volume.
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
              Recommended Main Exercises: Half Lay Planche, Straddle Planche,
              Planche Lean, Band-Assisted Full Planche
            </p>
            <p>
              Recommended Accessory Exercises: Straddle Planche PU, Pseudo
              Push-up, Scapular Push-ups, HSPU
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Push-up"
        name2="Half Lay Planche"
        name3="Full Planche"
        name4="Full Planche PU"
        name5="Maltese"
        link1="/tutorials/pushup"
        link2="/tutorials/halflaypl"
        link3="/tutorials/fullpl"
        link4="/tutorials/fullplpu"
        link5="/tutorials/maltese"
        svg1="push-up"
        svg2="half-lay-pl"
        svg3="full-pl"
        svg4="full-pl-pu"
        svg5="maltese"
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
                <li>Straight arms & fully locked elbows</li>
                <li>Scapula is protracted and depressed</li>
                <li>
                  Hands turned at a 45 degree angle and elbows/biceps facing
                  forward (or neutral on parallettes)
                </li>
                <li>
                  Hands placed shoulder-width apart, aligned under your center
                  of mass
                </li>
                <li>
                  Entire body forms one flat horizontal line parallel to the
                  ground
                </li>
                <li>Legs straight and squeezed together with pointed toes</li>
                <li>
                  Hips level with shoulders, lower back flat with slight
                  posterior pelvic tilt
                </li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bent arms</li>
                <li>Weak/retracted scapula</li>
                <li>High/piked hips or sagging hips</li>
                <li>Arched lower back (banana back)</li>
                <li>Legs drifting apart or knees bending</li>
                <li>Hands facing straight forward on the floor</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="full-pl" />
      <Footer />
    </>
  );
}
