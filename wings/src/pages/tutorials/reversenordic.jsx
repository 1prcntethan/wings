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

export function ReverseNordic() {
  return (
    <>
      <Navbar />
      <SkillHero title="reverse nordic curl" identifier="reverse-nordic" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Reverse Nordic Curl")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Reverse Nordic Curl")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Reverse Nordic Curl")}
              </p>
              <p>High Strain Areas: Knees, Quads, Ankles</p>
            </div>
            <div className="overview-explanation">
              The Reverse Nordic Curl is essentially a bodyweight leg extension
              that loads your quadriceps—especially the rectus femoris—at full
              stretch while your hips stay extended. Because your knees bend
              deeply under your own bodyweight, it simultaneously builds quad
              hypertrophy, eccentric strength, and active knee-flexion mobility.
              That makes it a standout calisthenics leg skill for people who
              want resilient knees and serious quad stimulus without machines.
              Respect the progression, though: leaning all the way back on day
              one puts massive tension on the patellar and quadriceps tendons,
              so start with partial range of motion onto a pad/bench or use a
              resistance band for assistance and build depth gradually over
              weeks.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Reverse Nordic Curl
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Kneel on a padded mat or folded towel with your knees roughly hip- to shoulder-width apart and the tops of your feet flat on the floor (or tuck your toes if flat ankles cramp).
                  </li>
                  <li>
                    Lock your body into one rigid straight line from your knees through your hips to your shoulders by squeezing your glutes hard and bracing your abs (posterior pelvic tilt).
                  </li>
                  <li>
                    Keep your arms relaxed at your sides or crossed over your chest, and initiate the rep strictly by bending at the knees—not hinging at the hips.
                  </li>
                  <li>
                    Slowly lean backward as one solid plank as far as you can control without losing your glute squeeze or letting your lower back arch.
                  </li>
                  <li>
                    Pause briefly at your controlled end range (beginners can tap a bench, stacked pads, or couch behind them to measure depth consistently).
                  </li>
                  <li>
                    Drive your shins into the floor and contract your quads forcefully to pull your torso smoothly back to the upright kneeling position while keeping your hips locked straight.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps for strength, or 8-12 reps for hypertrophy/volume.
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
              Recommended Main Exercises: Split Squat, Bulgarian Split Squat, Partial-ROM Reverse Nordic Curl, Band-Assisted Reverse Nordic Curl
            </p>
            <p>
              Recommended Accessory Exercises: Couch Stretch, Heel-Elevated Squat, Sissy Squat (Assisted), Terminal Knee Extensions
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Split Squat"
        name2="Bulgarian Split Squat"
        name3="Reverse Nordic Curl"
        name4="Sissy Squat"
        name5="N/A"
        link1="/tutorials/splitsquat"
        link2="/tutorials/bulgariansplitsquat"
        link3="/tutorials/reversenordic"
        link4="/tutorials/sissysquat"
        link5="#"
        svg1="split-squat"
        svg2="bulgarian-split-squat"
        svg3="reverse-nordic"
        svg4="sissy-squat"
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
                <li>Straight, rigid line from knees through hips to shoulders throughout the rep</li>
                <li>Glutes stay squeezed and core braced (posterior pelvic tilt) the entire time</li>
                <li>Movement happens purely through knee flexion and extension</li>
                <li>Slow, controlled eccentric lean back without collapsing into the stretch</li>
                <li>Knees rest on a soft surface wide enough to lower comfortably between the heels</li>
                <li>Smooth pull back up led by the quads rather than whipping the torso</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Sitting the hips back toward the heels (hinging at the hips instead of staying straight)</li>
                <li>Overarching the lower back to reach farther backward</li>
                <li>Dropping quickly into the bottom and bouncing out of the stretch</li>
                <li>Training through sharp anterior knee pain instead of scaling depth or using band assistance</li>
                <li>Letting the glutes relax as you try to pull back up</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="reverse-nordic" />
      <Footer />
    </>
  );
}
