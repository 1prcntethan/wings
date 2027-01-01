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

export function HumanFlag() {
  return (
    <>
      <Navbar />
      <SkillHero title="human flag" identifier="human-flag" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Human Flag")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Human Flag")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Human Flag")}
              </p>
              <p>High Strain Areas: Shoulders, Elbows, Wrists</p>
            </div>
            <div className="overview-explanation">
              The Human Flag is one of the most recognizable skills in calisthenics and is usually one of the first skills people think of when it comes to core strength. Although your obliques are heavily involved in keeping your hips from sagging, a large portion of the strength needed for the Human Flag actually comes from your upper body. Your top arm pulls down on the bar using your lats while your bottom arm pushes against the bar using your shoulders and triceps. Both of these movements happen simultaneously to lift your body off the ground. Stall bars are especially useful when first learning the Human Flag as they allow you to adjust your hand placement and push directly down on a horizontal bar with your bottom hand.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Human Flag
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Stand sideways beside a set of stall bars and grip a lower bar with your bottom hand, palm facing down.</li>
                  <li>Reach overhead with your top arm and grip a higher bar directly above your bottom hand, placing your hands slightly wider than shoulder-width apart.</li>
                  <li>Straighten both arms and lean away from the stall bars while keeping your chest facing out to the side.</li>
                  <li>Push down through your bottom arm and simultaneously pull with your top arm, tucking your knees toward your chest as you lift your feet off the ground.</li>
                  <li>Raise your hips to shoulder height and extend both legs straight out to the side with your knees locked, feet together, and body parallel to the ground.</li>
                  <li>Hold this position with your core and glutes engaged, then tuck your knees back in and slowly lower your feet to the ground.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can hold the position for 5-15 seconds per set on each side (use a Tuck, Single Leg, or Straddle Human Flag to decrease the difficulty). Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: Feet-Assisted Human Flag, Tuck Human Flag, Single Leg Human Flag, Straddle Human Flag</p>
            <p>Recommended Accessory Exercises: Pull-ups, Pike Push-ups, Side Planks, Hanging Oblique Raises</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Scapula Pull-up"
        name2="Pull-up"
        name3="Human Flag"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/scapulapullup"
        link2="/tutorials/pullup"
        link3="/tutorials/humanflag"
        link4="#"
        link5="#"
        svg1="scapula-pull-up"
        svg2="pull-up"
        svg3="human-flag"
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
                  <li>Hands are vertically aligned with each other</li>
                  <li>Bottom arm actively pushes against the bar with the elbow locked</li>
                  <li>Top arm stays straight and actively pulls on the bar</li>
                  <li>Shoulders and hips are stacked directly over one another when viewed from the feet</li>
                  <li>Shoulders, hips, and ankles form a straight line parallel to the ground</li>
                  <li>Legs stay together with the knees locked and toes pointed</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Bending the top arm to pull yourself closer to the bar</li>
                  <li>Letting the bottom shoulder collapse toward the ear</li>
                  <li>Rotating the chest and hips toward the ground</li>
                  <li>Allowing the hips to sag below the shoulders</li>
                  <li>Kicking the legs up and falling straight back down without holding the position</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="human-flag" />
      <Footer />
    </>
  );
}
