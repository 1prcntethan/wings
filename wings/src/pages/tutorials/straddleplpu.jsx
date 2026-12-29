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

export function StraddlePLPU() {
  return (
    <>
      <Navbar />
      <SkillHero title="straddle planche pushup" identifier="straddle-pl-pu" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Straddle Planche PU")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Straddle Planche PU")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Straddle Planche PU")}
              </p>
              <p>High Strain Areas: Wrists, Bicep Tendon, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Straddle Planche Pushup takes the static straddle planche and
              adds a full bent-arm press. Because you're moving through a deep
              forward lean while keeping your legs spread and off the ground, it
              hammers the anterior deltoids, upper chest, and triceps at the
              same time. Having a solid static straddle planche first makes a
              huge difference, since you need to lock back into clean
              protraction at the top of every rep.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Straddle Planche Pushup
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Start in a clean Straddle Planche on the floor (hands turned
                    out around 45 degrees) or on parallettes, with elbows locked
                    and scapula protracted and depressed.
                  </li>
                  <li>
                    Keep your legs fully straight and spread wide, glutes and
                    abs squeezed, and hips level with your shoulders.
                  </li>
                  <li>
                    Begin lowering your body under control by bending your
                    elbows and keeping them tucked close to your torso, not
                    flaring out to the sides.
                  </li>
                  <li>
                    Maintain your forward shoulder lean as you descend so your
                    hands stay near your center of gravity instead of drifting
                    back.
                  </li>
                  <li>
                    Lower until your elbows reach roughly 90 degrees (or your
                    chest/shoulders approach hand height) without letting your
                    feet touch the ground.
                  </li>
                  <li>
                    Press back up explosively while holding the straddle line,
                    fully locking out your elbows and re-protracting your
                    scapula at the top.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a
                    difficulty where you can hit 3-6 clean reps for strength
                    (using resistance bands or negatives if you aren't there
                    yet), or 6-8+ reps for volume.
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
              Recommended Main Exercises: Straddle Planche, Adv. Tuck Planche
              PU, Pseudo Push-up, Band-Assisted Straddle Planche PU
            </p>
            <p>
              Recommended Accessory Exercises: 90 Degree Hold, HSPU, Dips,
              Scapular Push-ups
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Push-up"
        name2="Adv. Tuck Planche PU"
        name3="Straddle Planche PU"
        name4="Full Planche"
        name5="Full Planche PU"
        link1="/tutorials/pushup"
        link2="/tutorials/advtuckplpu"
        link3="/tutorials/straddleplpu"
        link4="/tutorials/fullpl"
        link5="/tutorials/fullplpu"
        svg1="push-up"
        svg2="adv-tuck-pl-pu"
        svg3="straddle-pl-pu"
        svg4="full-pl"
        svg5="full-pl-pu"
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
                  Full elbow lockout and scapular protraction at the top of
                  every rep
                </li>
                <li>
                  Elbows stay tucked close to the body on the descent and press
                </li>
                <li>At least a 90 degree elbow bend at the bottom</li>
                <li>
                  Hands turned at a 45 degree angle on the floor (or neutral on
                  parallettes), shoulder-width apart
                </li>
                <li>
                  Forward lean is maintained through the entire range of motion
                </li>
                <li>
                  Legs stay straight, wide, and off the ground with hips level
                </li>
                <li>
                  Core and glutes stay tight so the lower back stays flat
                </li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Not locking out arms or skipping protraction at the top</li>
                <li>Shallow range of motion (half-repping)</li>
                <li>Flaring elbows wide during the press</li>
                <li>Piking hips high or dropping legs/hips as you push up</li>
                <li>Arching the lower back (banana back)</li>
                <li>Bending the knees to shorten the lever mid-rep</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="straddle-pl-pu" />
      <Footer />
    </>
  );
}
