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

export function BackLever() {
  return (
    <>
      <Navbar />
      <SkillHero title="back lever" identifier="back-lever" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Back Lever")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Back Lever")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Back Lever")}
              </p>
              <p>High Strain Areas: Bicep Tendon, Elbows, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Back Lever is one of the foundational straight-arm skills in
              calisthenics and gymnastics. Hanging face-down with your arms locked
              behind your torso places heavy tension across your distal bicep tendons,
              anterior deltoids, and chest, while your lower back, glutes, and abs
              work to keep your body completely flat. Even though it sits in the
              horizontal push tree because of its shoulder and chest demand, it is
              trained on a pull-up bar or gymnastics rings and carries over directly
              to straight-arm tendon conditioning. Take your time with
              progressions—especially if using a supinated (palms-up) grip—so your
              elbows and bicep tendons adapt safely.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Back Lever
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Grip a pull-up bar or gymnastics rings at shoulder width. Beginners
                    should start with a pronated (overhand) grip to reduce bicep tendon
                    strain; move to a supinated (underhand) grip only after building solid
                    straight-arm conditioning.
                  </li>
                  <li>
                    Pull into an inverted hang (or tuck up through a Skin the Cat) with your
                    legs overhead and your arms completely straight.
                  </li>
                  <li>
                    Set your scapula slightly protracted and depressed, keeping your
                    shoulders packed down away from your ears rather than collapsing
                    forward.
                  </li>
                  <li>
                    Squeeze your glutes, abs, and legs tight with a slight posterior pelvic
                    tilt so your lower back stays flat instead of arching.
                  </li>
                  <li>
                    Slowly lower your body backward through a controlled negative until your
                    torso and legs are completely horizontal and parallel to the ground.
                  </li>
                  <li>
                    Hold the horizontal line with locked elbows, chest facing the floor, and
                    toes pointed, actively pressing the bar or rings toward your hips.
                  </li>
                  <li>
                    Exit with control by pulling back into a tuck or lowering smoothly to a
                    German Hang—never drop suddenly out of the hold.
                  </li>
                  <li>
                    To use this exercise effectively, perform holds at a difficulty where
                    you can hold them for at least 6-8 seconds, counting each hold as a set.
                    Use Tuck, Adv. Tuck, Straddle, or Half Lay Back Lever regressions until
                    you can hold the full line cleanly.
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
              Recommended Main Exercises: Tuck Back Lever, Adv. Tuck Back Lever,
              Straddle Back Lever, Skin the Cat
            </p>
            <p>
              Recommended Accessory Exercises: German Hang, 90 Degree Hold, Planche
              Lean, Hollow Body Hold
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Push-up"
        name2="90 Degree Hold"
        name3="Back Lever"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/pushup"
        link2="/tutorials/ninetydeghold"
        link3="/tutorials/backlever"
        link4="#"
        link5="#"
        svg1="push-up"
        svg2="ninety-deg-hold"
        svg3="back-lever"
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
                  Hands placed shoulder-width apart (pronated for beginners, supinated
                  once conditioned)
                </li>
                <li>
                  Body forms one flat horizontal line parallel to the ground, face-down
                </li>
                <li>Hips level with shoulders</li>
                <li>
                  Glutes and abs squeezed tight with a flat lower back (slight posterior
                  pelvic tilt)
                </li>
                <li>Scapula stable and depressed, not collapsed into the shoulders</li>
                <li>Legs fully extended, squeezed together, and toes pointed</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bent elbows</li>
                <li>Arched lower back (banana back) or sagging hips</li>
                <li>High/piked hips above shoulder level</li>
                <li>Shrugged or collapsed shoulders</li>
                <li>
                  Jumping straight into a supinated full hold without conditioning the
                  bicep tendons
                </li>
                <li>Letting legs drift apart or knees bend</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="back-lever" />
      <Footer />
    </>
  );
}
