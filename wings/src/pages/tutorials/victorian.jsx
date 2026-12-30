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

export function Victorian() {
  return (
    <>
      <Navbar />
      <SkillHero title="victorian" identifier="victorian" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Victorian")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Victorian")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Victorian")}
              </p>
              <p>High Strain Areas: Bicep Tendons, Shoulders, Elbows</p>
            </div>
            <div className="overview-explanation">
              The Victorian (Inverted Swallow) is one of the most advanced horizontal pulling skills in calisthenics and gymnastics. The main difference between a Full Front Lever and a Victorian is the position of the rings in relation to your body. In a Full Front Lever, your body hangs below the rings with your arms extended upwards at an angle. In a Victorian, your entire body is raised to the same height as the rings with your arms extended out to the sides and back toward your hips. Even raising your body a few inches higher than your regular Front Lever drastically increases the difficulty of the hold. Assisted Victorian holds with a counterweight system or a qualified spotter allow you to train this position while decreasing the strain on your shoulders and bicep tendons.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Victorian
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>Grip a pair of gymnastics rings with your arms straight and enter an inverted hang with your legs together and toes pointed upwards.</li>
                  <li>Depress your shoulders and contract your abs, glutes, and quads to keep your body in a straight line.</li>
                  <li>Slowly lower your legs and hips together in front of you while keeping your elbows completely locked.</li>
                  <li>Press down through the rings and extend your arms out to the sides and back toward your hips as your body approaches horizontal.</li>
                  <li>Bring your shoulders, hips, and ankles in line with the rings with your chest facing the ceiling and your legs completely straight.</li>
                  <li>Hold this position, then slowly lower your body below the rings into a Front Lever and return to a hang under control.</li>
                  <li>To use this exercise effectively, perform these at a difficulty where you can hold the position for 4-10 seconds per set (use a counterweight system or a qualified spotter to decrease the difficulty). Remember that each hold counts as a set, never a rep.</li>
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
            <p>Recommended Main Exercises: Assisted Victorian Hold, Assisted Victorian Negatives, Assisted Front Lever to Victorian Raises</p>
            <p>Recommended Accessory Exercises: Full Front Lever, Front Lever Raises, Front Lever Rows, Straight Arm Pulldowns</p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Tuck FL"
        name2="Adv. Tuck FL"
        name3="Full Front Lever"
        name4="Victorian"
        name5="N/A"
        link1="/tutorials/tuckfl"
        link2="/tutorials/advtuckfl"
        link3="/tutorials/fullfl"
        link4="/tutorials/victorian"
        link5="#"
        svg1="tuck-fl"
        svg2="adv-tuck-fl"
        svg3="full-fl"
        svg4="victorian"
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
                  <li>Shoulders and hips stay level with the rings</li>
                  <li>Chest faces directly upwards throughout the hold</li>
                  <li>Both elbows stay completely locked out</li>
                  <li>Rings remain level and evenly spaced on either side of the body</li>
                  <li>Core and glutes stay engaged to maintain a straight body line</li>
                  <li>Legs stay together with the knees straight and toes pointed</li>
                </ul>
            </div>
            <div>
              Bad Form Cues:
                <ul>
                  <li>Bending the elbows to pull the rings closer to the body</li>
                  <li>Letting the shoulders drop below the rings while keeping the hips high</li>
                  <li>Piking at the hips to shorten the lever</li>
                  <li>Resting the forearms against the straps for support</li>
                  <li>Dropping out of the hold without controlling the descent</li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="victorian" />
      <Footer />
    </>
  );
}
