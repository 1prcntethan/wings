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

export function StraddlePL() {
  return (
    <>
      <Navbar />
      <SkillHero title="straddle planche" identifier="straddle-pl" />
      {svgDivider.get("0")}
      <div className="skill-info-container">
        <div className="skill-info">
          <div className="skill-section-title">overview</div>
          <div className="difficulty-muscle">
            <div className="skill-difficulty">
              <Link to="/terminology" className="link-text">
                Skill Difficulty: {skillDiff.get("Straddle Planche")}
              </Link>
              <br />
              <p>Time to Learn: {skillTime.get("Straddle Planche")}</p>
              <p>
                Targeted Muscles: {skillMuscle.get("Straddle Planche")}
              </p>
              <p>High Strain Areas: Wrists, Bicep Tendon, Shoulders</p>
            </div>
            <div className="overview-explanation">
              The Straddle Planche is the next progression after the Super
              Advanced Tuck Planche. The anterior deltoid (front delt) is the
              main muscle used in this exercise, supported heavily by the upper
              chest, serratus, and core. Spreading your legs wide into a
              straddle shortens the lever arm compared to a full planche, which
              is why most athletes unlock this before the full version. Straight
              arms, scapular protraction and depression, and a flat lower back
              should still be emphasized.
            </div>
          </div>

          <div className="exercise-instructions-container">
            Step-by-Step ~ Straddle Planche
            <div className="exercise-instructions">
              <input id="skill-read-more" type="checkbox" />

              <div className="skill-instructions">
                <ul>
                  <li>
                    Start on the floor (or parallettes) with your hands placed
                    shoulder-width apart. If you're on the floor, turn your
                    hands out at roughly a 45 degree angle to reduce wrist
                    strain.
                  </li>
                  <li>
                    Ensure your elbows are completely straightened, turn your
                    biceps/elbow pits forward, and push through the floor so
                    your scapula is protracted and depressed.
                  </li>
                  <li>
                    Enter from a Super Advanced Tuck Planche (or lean forward
                    from a wide straddle stance until the load on your feet
                    becomes light).
                  </li>
                  <li>
                    Lean your shoulders farther forward past your wrists so your
                    hands stay directly under your center of gravity.
                  </li>
                  <li>
                    Slowly extend both legs straight out to the sides into a
                    wide straddle. The wider your straddle, the shorter the
                    lever arm and the easier the hold will be.
                  </li>
                  <li>
                    Squeeze your glutes and abs to keep your lower back flat
                    (slight posterior pelvic tilt) and hold your hips level with
                    your shoulders.
                  </li>
                  <li>
                    Keep your knees locked and point your toes so your legs stay
                    active instead of sagging toward the ground.
                  </li>
                  <li>
                    Lower back down with control instead of dropping out of the
                    hold.
                  </li>
                  <li>
                    To use this exercise effectively, perform holds at a
                    difficulty where you can hold them for at least 6-8 seconds,
                    counting each hold as a set. If you aren't there yet, use
                    resistance bands or regressions to build up your hold time.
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
              Recommended Main Exercises: Super Adv. Tuck PL, Adv. Tuck Planche,
              Planche Lean, Band-Assisted Straddle Planche
            </p>
            <p>
              Recommended Accessory Exercises: Adv. Tuck Planche PU, Pseudo
              Push-up, Scapular Push-ups, Dips
            </p>
          </div>
        </div>
      </div>
      {svgDivider.get("1")}
      <ProgressionChart
        name1="Push-up"
        name2="Super Adv. Tuck PL"
        name3="Straddle Planche"
        name4="Half Lay Planche"
        name5="Full Planche"
        link1="/tutorials/pushup"
        link2="/tutorials/superadvtuckpl"
        link3="/tutorials/straddlepl"
        link4="/tutorials/incomplete"
        link5="/tutorials/incomplete"
        svg1="push-up"
        svg2="super-adv-tuck-pl"
        svg3="straddle-pl"
        svg4="half-lay-pl"
        svg5="full-pl"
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
                <li>Straight arms & locked elbows</li>
                <li>Scapula is protracted and depressed</li>
                <li>
                  Hands turned at a 45 degree angle and elbows/biceps facing
                  forward (or neutral grip on parallettes)
                </li>
                <li>Hands are placed shoulder-width apart</li>
                <li>Legs are fully straight and spread wide into a straddle</li>
                <li>Hips are at the same height as shoulders</li>
                <li>
                  Lower back is flat with a slight posterior pelvic tilt, no
                  excessive arching
                </li>
                <li>Glutes and core are engaged throughout the hold</li>
                <li>Pointed feet/toes (for aesthetics and leg tension)</li>
              </ul>
            </div>
            <div>
              Bad Form Cues:
              <ul>
                <li>Bent arms</li>
                <li>Weak/retracted scapula</li>
                <li>Hands facing straight forward on the floor</li>
                <li>Hands are placed too far/close together</li>
                <li>High/piked hips or sagging hips</li>
                <li>Arched lower back (banana back)</li>
                <li>Bent knees or relaxed legs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {svgDivider.get("3")}
      <YTTutorial identifier="straddle-pl" />
      <Footer />
    </>
  );
}
