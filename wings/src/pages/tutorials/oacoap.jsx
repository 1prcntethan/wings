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

export function OACOAP() {
  return (
    <>
      <Navbar />
      <SkillHero title="oac/oap" identifier="oac-oap" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("OAC/OAP")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("OAC/OAP")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("OAC/OAP")}
              </p>
              <p>High Strain Areas: Elbows, Bicep Tendon, Forearms, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The One Arm Chin-Up (OAC, supinated grip) and One Arm Pull-Up (OAP,
              pronated grip) are the ultimate tests of raw vertical pulling strength
              in calisthenics. Unlike skills that depend heavily on balance or complex
              technique, the OAC/OAP comes down to brute unilateral lat, bicep, and
              forearm strength paired with rock-solid elbow and shoulder conditioning.
              Most athletes unlock the OAC first because the underhand grip maximizes
              bicep leverage, then progress to the stricter pronated OAP (or train on
              rings where the grip naturally rotates from pronated to
              neutral/supinated). Because every rep puts your entire bodyweight
              through one elbow and bicep tendon, prioritize crisp low-rep sets and
              plenty of rest between sessions.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ OAC/OAP
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Grip the bar (or a single gymnastics ring) firmly with one
                    hand—supinated for OAC, pronated for OAP—and hang from a dead stop with
                    your arm completely straight and your free hand off the bar and away
                    from your working wrist.
                  </li>
                  <li>
                    Brace your core, squeeze your glutes and legs slightly in front of you
                    (hollow tension), and depress your working shoulder to lock your lat in
                    before bending your elbow.
                  </li>
                  <li>
                    Pull powerfully out of the bottom by driving your elbow down toward your
                    ribs—getting past the first few inches out of the dead hang is the
                    hardest part of the rep.
                  </li>
                  <li>
                    Keep your free arm out to the side or tight to your torso to help
                    counterbalance body rotation and prevent spinning.
                  </li>
                  <li>
                    Continue pulling smoothly through the 90-degree sticking point until
                    your chin clearly passes above the bar (or ring).
                  </li>
                  <li>
                    Lower yourself back down under control to a full dead hang without
                    slamming into the bottom joint.
                  </li>
                  <li>
                    To use this exercise effectively, perform low-rep strength sets (1-3
                    clean reps per arm with 3-5 minutes rest) and use Assisted OAC, Assisted
                    OAP, Weighted Pull-ups, and controlled negatives to accumulate the rest
                    of your weekly pulling volume safely.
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
              Recommended Main Exercises: Assisted OAP, Assisted OAC, Weighted
              Pull-ups, One-Arm Negatives (Eccentrics)
            </p>
            <p>
              Recommended Accessory Exercises: Archer Pull-up, One-Arm Active Hang,
              One-Arm Lock-Off Holds, Forearm & Elbow Conditioning
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Pull-up"
        name2="Assisted OAP"
        name3="OAC/OAP"
        name4="N/A"
        name5="N/A"
        link1="/tutorials/pullup"
        link2="/tutorials/assistedoap"
        link3="/tutorials/oacoap"
        link4="#"
        link5="#"
        svg1="pull-up"
        svg2="assisted-oap-oac"
        svg3="oac-oap"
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
                <li>Starts from a full dead hang with a locked elbow and no swing</li>
                <li>Free hand stays completely off the bar and off the working arm/wrist</li>
                <li>Strong scapular depression and lat engagement to initiate the pull</li>
                <li>Chin clearly clears bar height at the top of the rep</li>
                <li>
                  Core and legs stay tight with minimal kipping or uncontrolled spinning
                </li>
                <li>Controlled descent back to full arm extension</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>
                  Grabbing your own working wrist or forearm with the free hand (that's an
                  assisted variation, not a true OAC/OAP)
                </li>
                <li>Starting with a bent arm instead of a full dead hang</li>
                <li>Kipping or violently kicking the legs to clear the chin</li>
                <li>Cutting the top short with the chin below bar level</li>
                <li>
                  Dropping uncontrolled into the bottom hang (high risk of bicep/elbow
                  strain)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="oac-oap" />
      <Footer />
    </>
  );
}
