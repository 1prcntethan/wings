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

export function NordicCurl() {
  return (
    <>
      <Navbar />
      <SkillHero title="nordic curl" identifier="nordic-curl" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Nordic Curl")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Nordic Curl")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Nordic Curl")}
              </p>
              <p>High Strain Areas: Hamstrings, Knees, Calves</p>
            </div>
            <div className="overview-explanation">
              The Nordic Curl (also called the Nordic Hamstring Curl) is the
              gold-standard bodyweight hamstring exercise in calisthenics and
              sports performance. Most bodyweight leg movements are heavily
              quad-dominant, which leaves the posterior chain undertrained—Nordic
              Curls directly fix that gap by loading your hamstrings maximally
              through knee flexion under your entire torso's leverage. Research
              and strength coaches widely favor them for both serious hamstring
              hypertrophy and reducing hamstring strain risk. Because a full
              concentric rep from the floor is brutally hard at first, nearly
              everyone starts with slow controlled eccentrics (lowering down and
              catching yourself with your hands), band-assisted reps, or an
              inclined Nordic bench before pulling back up completely
              unassisted.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Nordic Curl
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Kneel on a thick mat or cushion and securely anchor your ankles underneath a Nordic strap, a loaded barbell on low safeties, a sturdy couch, or have a training partner hold your ankles firmly down.
                  </li>
                  <li>
                    Set your body in a tall straight line from your knees to your shoulders by squeezing your glutes and bracing your core so your hips do not pike backward.
                  </li>
                  <li>
                    Keep your hands ready in front of your chest (or hold a resistance band anchored behind you if using assistance).
                  </li>
                  <li>
                    Slowly lower your torso forward as one rigid plank, fighting gravity with your hamstrings for as long as you can maintain control—aim for a 3-5 second descent.
                  </li>
                  <li>
                    If you are still building strength, catch yourself gently with your hands at the bottom in a push-up position, then give yourself the smallest push needed so your hamstrings do the work of pulling you back up.
                  </li>
                  <li>
                    Once strong enough for full reps, lower until your chest nearly touches the floor, then drive your heels hard into the anchor and curl your torso all the way back to upright without breaking at the hips.
                  </li>
                  <li>
                    To use this exercise effectively, perform these at a difficulty where you can do 4-8 clean reps for strength, or 8-12 reps for hypertrophy/volume (using band assistance or eccentrics to stay in that range).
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
              Recommended Main Exercises: Eccentric Nordic Curl (Slow Negatives), Band-Assisted Nordic Curl, Sliding Leg Curl, Ring Hamstring Curl
            </p>
            <p>
              Recommended Accessory Exercises: Single-Leg Glute Bridge, Hip Hinge / Bodyweight Good Morning, Romanian Deadlift (if using weights), Calf Raises
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Bulgarian Split Squat"
        name2="Reverse Nordic Curl"
        name3="Nordic Curl"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/bulgariansplitsquat"
        link2="/tutorials/reversenordic"
        link3="/tutorials/nordiccurl"
        link4="#"
        link5="#"
        svg1="bulgarian-split-squat"
        svg2="reverse-nordic"
        svg3="nordic-curl"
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
                <li>Ankles are anchored securely with padding so your heels can drive upward cleanly</li>
                <li>Hips stay fully extended (glutes squeezed, abs braced) in a straight line with knees and shoulders</li>
                <li>Slow, smooth eccentric lowering under continuous hamstring tension</li>
                <li>Chest leads the descent rather than bowing the head or rounding the spine</li>
                <li>On full reps, hips stay flat as your hamstrings pull your torso back up</li>
                <li>Knees rest on a comfortable pad so patellar pressure doesn't cut the set short</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bending at the hips (piking the butt back) to shorten the lever and cheat the rep</li>
                <li>Free-falling face-first past the halfway point instead of controlling the descent</li>
                <li>Hyperextending the lower back and letting the ribs flare out</li>
                <li>Pushing off the floor so hard with your hands that the hamstrings skip the concentric</li>
                <li>Letting your feet slip out from the anchor mid-rep</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="nordic-curl" />
      <Footer />
    </>
  );
}
