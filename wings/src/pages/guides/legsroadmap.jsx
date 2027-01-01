import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function LegsRmp() {
  return (
    <>
      <Navbar />
      <div className="guide-hero">
        <div className="guide-hero--title">legs roadmap</div>
        <div className="guide-hero--blurb">
          Welcome to the leg skills roadmap from WINGS. This guide maps out the
          progression path for calisthenics lower-body skills, from basic squats
          all the way to the dragon pistol squat.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">beginner legs</div>

        <div className="guide-text">
          Let’s be honest—a lot of calisthenics athletes neglect legs because
          upper-body skills like the planche and front lever get all the
          spotlight. The good news is that bodyweight leg skills are some of the
          fastest, most rewarding progressions you can learn, and they build
          real athleticism, balance, and knee resilience.
        </div>

        <div className="guide-text">
          Your leg journey starts with the{" "}
          <Link to="/tutorials/squat" className="guide-external-link">
            Bodyweight Squat
          </Link>{" "}
          and the{" "}
          <Link to="/tutorials/splitsquat" className="guide-external-link">
            Split Squat
          </Link>
          . At the beginner stage, your goal is{" "}
          <strong>
            building basic lower-body strength, clean knee tracking, and full
            ankle and hip mobility
          </strong>
          . Focus on sinking all the way down with your heels flat on the floor
          and your torso controlled, rather than rushing through sloppy
          half-reps. Once 15-20 clean Bodyweight Squats and 10-12 clean Split
          Squats per leg feel easy, you are ready to step into true unilateral
          loading.
        </div>

        <div className="guide-text">
          The next step is moving into upper-beginner single-leg work: the{" "}
          <Link to="/tutorials/bulgariansplitsquat" className="guide-external-link">
            Bulgarian Split Squat
          </Link>{" "}
          and the{" "}
          <Link to="/tutorials/assistedpistolsquat" className="guide-external-link">
            Assisted Pistol Squat
          </Link>
          . Elevating your rear foot on a bench in the Bulgarian Split Squat
          puts nearly all your bodyweight onto your front leg, building serious
          quad and glute strength while fixing left-to-right imbalances. At the
          same time, holding rings or a doorframe for Assisted Pistol Squats
          introduces your ankles, knees, and hip flexors to the deep single-leg
          bottom position without forcing you to fight balance on day one.
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">intermediate legs</div>
        <div className="guide-text">
          Once you own strong Bulgarian Split Squats and light-assistance
          pistols, the leg roadmap branches into <strong>two distinct paths</strong>
          —and the best athletes train both so they don’t develop huge weak
          links:
          <ul>
            <li>
              <strong>Single-leg squat path:</strong> This leads directly to
              your first landmark leg skill, the{" "}
              <Link to="/tutorials/pistolsquat" className="guide-external-link">
                Pistol Squat
              </Link>
              . Mastering a strict Pistol Squat means combining unilateral quad
              and glute strength with deep ankle dorsiflexion and active
              hip-flexor compression so your free leg stays straight off the
              ground. Don’t be surprised if mobility—not raw strength—is what
              slows you down here.
            </li>
            <li>
              <strong>Knee-flexion & posterior-chain path:</strong> Alongside
              squats, intermediate leg training introduces bodyweight isolation
              skills that load your legs at extreme leverage. The{" "}
              <Link to="/tutorials/reversenordic" className="guide-external-link">
                Reverse Nordic Curl
              </Link>{" "}
              and{" "}
              <Link to="/tutorials/sissysquat" className="guide-external-link">
                Sissy Squat
              </Link>{" "}
              hammer your quads in a deeply stretched position, building both
              size and rock-solid knee tendons. Meanwhile, the{" "}
              <Link to="/tutorials/nordiccurl" className="guide-external-link">
                Nordic Curl
              </Link>{" "}
              targets your hamstrings—the one muscle group most squat-heavy
              calisthenics routines miss completely.
            </li>
          </ul>
        </div>
        <div className="guide-text">
          You don’t need to finish one branch before touching the other.
          Pairing a single-leg squat progression with a posterior-chain exercise
          like the Nordic Curl and a stretched-quad skill like the Reverse
          Nordic Curl gives you{" "}
          <strong>balanced, injury-resistant legs</strong> while keeping
          progress moving across the whole skill tree.
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">advanced legs</div>
        <div className="guide-text">
          After you can knock out clean, controlled reps of the{" "}
          <Link to="/tutorials/pistolsquat" className="guide-external-link">
            Pistol Squat
          </Link>
          ,{" "}
          <Link to="/tutorials/reversenordic" className="guide-external-link">
            Reverse Nordic Curl
          </Link>
          ,{" "}
          <Link to="/tutorials/sissysquat" className="guide-external-link">
            Sissy Squat
          </Link>
          , and{" "}
          <Link to="/tutorials/nordiccurl" className="guide-external-link">
            Nordic Curl
          </Link>
          , you’re ready for the top tier of bodyweight leg skills.
        </div>
        <div className="guide-text">
          First up is the{" "}
          <Link to="/tutorials/shrimpsquat" className="guide-external-link">
            Shrimp Squat
          </Link>
          . By holding your back foot behind your body instead of extending your
          leg forward, you strip away the counterbalance of a pistol squat and
          force your front quad to drive you out of the hole with pure strength.
          From there, you can elevate your standing foot on a block (an elevated
          shrimp squat) or hold your back foot with both hands to push the
          difficulty even higher.
        </div>
        <div className="guide-text">
          The final boss on the WINGS leg tree is the{" "}
          <Link to="/tutorials/dragonpistolsquat" className="guide-external-link">
            Dragon Pistol Squat
          </Link>
          . Threading your trailing leg behind your standing leg while squatting
          to full depth demands elite hip rotation, ankle mobility, balance, and
          deep-flexion quad strength all at once. Treat it like a true skill:
          groove the movement path on a low box or with light pole assistance,
          work on your 90/90 hip mobility, and build up patiently on both sides.
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">where to go from here</div>
        <div className="guide-text">
          Once you’ve conquered the bodyweight leg roadmap, you still have
          plenty of room to keep getting stronger. You can add external load to
          your{" "}
          <Link to="/tutorials/pistolsquat" className="guide-external-link">
            Pistol Squat
          </Link>
          ,{" "}
          <Link to="/tutorials/bulgariansplitsquat" className="guide-external-link">
            Bulgarian Split Squat
          </Link>
          , or{" "}
          <Link to="/tutorials/shrimpsquat" className="guide-external-link">
            Shrimp Squat
          </Link>{" "}
          with a weighted vest, kettlebell, or barbell, explore plyometrics like
          box jumps and broad jumps for explosive power, or blend in gym lifts
          (check out{" "}
          <Link to="/training/gymvscalisthenics" className="guide-external-link">
            Gym vs Calisthenics
          </Link>
          ). For how to actually plug these skills into your weekly routine
          without frying your recovery, head over to our{" "}
          <Link to="/training/traininglegs" className="guide-external-link">
            Training Legs
          </Link>{" "}
          guide!
        </div>
      </div>
      <Footer />
    </>
  );
}
