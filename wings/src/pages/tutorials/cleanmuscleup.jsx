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

export function CleanMuscleUp() {
  return (
    <>
      <Navbar />
      <SkillHero title="clean muscle-up" identifier="clean-muscle-up" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Clean Muscle-Up")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Clean Muscle-Up")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Clean Muscle-Up")}
              </p>
              <p>High Strain Areas: Elbows, Wrists, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Clean Muscle-Up (also known as the Strict Muscle-Up) strips away the
              knee kip, swing, and chicken-winging of a beginner muscle-up and
              replaces them with raw explosive—or even slow, controlled—strength.
              Instead of relying on momentum to throw yourself over the bar, you pull
              straight up along a tight path around the bar, rotate your wrists and
              elbows cleanly over the top at the same time, and press out into a
              locked straight-bar dip with your legs straight and together. Because
              the strict transition puts heavy torque on the elbows and wrists,
              building high explosive pull-ups (chest and waist height) and false grip
              strength makes all the difference.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Clean Muscle-Up
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Grab the bar shoulder-width apart using either a strong regular grip
                    (for an explosive strict pull) or a false grip (essential for slower,
                    zero-momentum strict reps).
                  </li>
                  <li>
                    Start from a dead stop in a straight-body hang with your legs together,
                    toes pointed, and abs braced—do not swing forward to build momentum.
                  </li>
                  <li>
                    Initiate an explosive pull while leaning slightly back so your chest
                    moves in a tight "C-curve" around the bar rather than colliding straight
                    into it.
                  </li>
                  <li>
                    Drive your elbows down and back until your lower chest/upper stomach
                    clears bar height, keeping your legs straight with no knee bend or kick.
                  </li>
                  <li>
                    Transition both elbows over the bar at the exact same time by rolling
                    your wrists over and leaning your chest forward into the bottom of a
                    straight-bar dip.
                  </li>
                  <li>
                    Press smoothly upward until your arms are completely locked out at the
                    top of the bar.
                  </li>
                  <li>
                    Lower back down under control through the transition into a dead hang
                    before starting the next rep.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where
                    you can do 3-6 clean reps for strength (using slow muscle-up negatives,
                    weighted pull-ups, or light bands if you're still cleaning up your kip),
                    or 6-8+ reps for volume.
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
              Recommended Main Exercises: Muscle-Up, Waist Pull-up, Weighted Pull-ups,
              Slow Muscle-Up Negatives
            </p>
            <p>
              Recommended Accessory Exercises: Chest Pull-up, Straight-Bar Dips, False
              Grip Pull-ups, Hollow Body Hold
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Pull-up"
        name2="Muscle-Up"
        name3="Clean Muscle-Up"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/pullup"
        link2="/tutorials/muscleup"
        link3="/tutorials/cleanmuscleup"
        link4="#"
        link5="#"
        svg1="pull-up"
        svg2="muscle-up"
        svg3="clean-muscle-up"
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
                <li>Dead-hang start with zero swing or kipping momentum</li>
                <li>
                  Legs stay straight, squeezed together, and toes pointed throughout the
                  entire rep
                </li>
                <li>
                  Both elbows transition over the bar simultaneously (no chicken-winging)
                </li>
                <li>
                  Tight, smooth pull path around the bar into a controlled chest lean over
                  the top
                </li>
                <li>Full elbow lockout at the top of the straight-bar dip</li>
                <li>Controlled descent back to a full dead hang</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bending the knees or kicking the legs (kipping) to get over the bar</li>
                <li>Chicken-winging (getting one elbow over the bar before the other)</li>
                <li>Starting with a big forward swing to generate momentum</li>
                <li>Hitting the bar with the chest and bouncing off it</li>
                <li>
                  Failing to lock out at the top or dropping straight down without control
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="clean-muscle-up" />
      <Footer />
    </>
  );
}
