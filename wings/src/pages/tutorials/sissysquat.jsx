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

export function SissySquat() {
  return (
    <>
      <Navbar />
      <SkillHero title="sissy squat" identifier="sissy-squat" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Sissy Squat")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Sissy Squat")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Sissy Squat")}
              </p>
              <p>High Strain Areas: Knees, Ankles, Toes</p>
            </div>
            <div className="overview-explanation">
              Don't let the old-school bodybuilding name fool you—the Sissy
              Squat is one of the toughest bodyweight quad builders in
              calisthenics. Unlike a standard squat where your hips sit back and
              share the work with your glutes, a true Sissy Squat keeps your
              hips locked straight in line with your torso while you rise onto
              the balls of your feet and push your knees far forward as your
              torso reclines backward. That geometry places almost 100% of the
              leverage on your quadriceps in a deeply stretched position,
              delivering intense hypertrophy and knee-tendon conditioning with
              zero weights. Beginners should start holding a doorway, squat
              rack, or ring with one hand for balance and scale depth gradually
              as knee and toe comfort improve.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Sissy Squat
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Stand tall with your feet roughly shoulder-width apart; if you are learning the movement, stand beside a sturdy post, doorframe, or ring and rest one hand on it lightly for balance.
                  </li>
                  <li>
                    Brace your abs and squeeze your glutes hard so your knees, hips, and shoulders form one locked straight line—keep this alignment from start to finish.
                  </li>
                  <li>
                    Rise high onto the balls of your feet while simultaneously driving your knees forward and leaning your torso backward as a single unit.
                  </li>
                  <li>
                    Continue lowering slowly with control until your knees are just above the floor (or as deep as you can comfortably control without losing hip extension or feeling sharp knee pain).
                  </li>
                  <li>
                    Pause briefly at the bottom under full quad tension rather than bouncing off your calves or joints.
                  </li>
                  <li>
                    Push firmly through the balls of your feet and contract your quads to pull your knees back and return smoothly to the standing position, keeping your hips extended the whole way up.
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
              Recommended Main Exercises: Assisted Sissy Squat (Holding Post/Doorframe), Reverse Nordic Curl, Bulgarian Split Squat
            </p>
            <p>
              Recommended Accessory Exercises: Heel-Elevated Squat, Couch Stretch, Calf Raises, Toe Extension / Foot Mobility Drills
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Bulgarian Split Squat"
        name2="Reverse Nordic Curl"
        name3="Sissy Squat"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/bulgariansplitsquat"
        link2="/tutorials/reversenordic"
        link3="/tutorials/sissysquat"
        link4="#"
        link5="#"
        svg1="bulgarian-split-squat"
        svg2="reverse-nordic"
        svg3="sissy-squat"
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
                <li>Straight, rigid line from knees through hips to shoulders (no hip fold)</li>
                <li>Heels stay lifted high on the balls of the feet throughout the descent and ascent</li>
                <li>Knees drive forward smoothly in line with the toes as the torso leans back</li>
                <li>Glutes remain squeezed and core braced to protect the lower back</li>
                <li>Controlled tempo into the bottom stretch without dropping or bouncing</li>
                <li>Hands (if assisted) only steady your balance rather than hoisting you up</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Sitting the hips back or bending at the waist (turning it into an awkward half-squat)</li>
                <li>Overarching the lower back to fake leaning farther backward</li>
                <li>Dropping too deep too fast before your knees and toes are conditioned for the load</li>
                <li>Letting the knees cave inward or wobble side to side</li>
                <li>Using momentum or whipping your upper body forward to stand back up</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="sissy-squat" />
      <Footer />
    </>
  );
}
