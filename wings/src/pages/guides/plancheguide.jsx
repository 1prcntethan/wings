import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function PlancheGuide() {
  return (
    <>
      <Navbar />
      <div className="guide-hero">
        <div className="guide-hero--title">planche guide</div>
        <div className="guide-hero--blurb">
          Welcome to the planche guide from WINGS. This guide will be a
          comprehensive guide on the path to the full planche.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">introduction</div>

        <div className="guide-text">
          The{" "}
          <Link to="/tutorials/fullpl" className="guide-external-link">
            Full Planche
          </Link>{" "}
          is an isometric/static skill that involves holding your entire body
          straight and parallel to the ground on two locked arms. On this site,
          it's rated S, for <strong>advanced</strong>, and takes around{" "}
          <strong>3-5 years</strong> to learn, given consistent training. The
          planche is arguably the most iconic pushing skill in calisthenics, and
          it takes serious patience and progressive overload to build. By
          learning the planche, you develop massive{" "}
          <strong>
            anterior deltoid, upper chest, serratus, and core strength
          </strong>
          .
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">prerequisites</div>

        <div className="guide-text">
          The planche is a straight-arm strength skill where the{" "}
          <strong>primary mover is the anterior deltoid (front delt)</strong>,
          backed up heavily by your upper chest and serratus anterior. The
          stronger your pressing base, the smoother your start will be.
        </div>

        <div className="guide-text">
          Just as important as muscle strength is{" "}
          <strong>joint and tendon conditioning</strong>. Planche training puts
          heavy leverage through your wrists, bicep tendons, and shoulders with
          locked elbows. Before jumping into hard holds, make sure you are
          warming up your wrists and building straight-arm tolerance (check out{" "}
          <Link
            to="/training/conditioningactivation"
            className="guide-external-link"
          >
            Conditioning & Activation
          </Link>{" "}
          for drills). You also want strong scapular protraction and depression,
          plus enough core strength to keep your lower back flat.
        </div>

        <div className="guide-text">
          Like the front lever, you'll build most of this along the way, so
          these are{" "}
          <strong>points to focus on rather than strict barriers</strong>. That
          said, having a solid base of around{" "}
          <strong>20-25 clean push-ups and 15 dips</strong> before starting
          planche progressions will save you a lot of frustration and joint
          pain.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">planche i</div>
        <div className="guide-heading">planche lean & pseudo push-ups</div>

        <div className="guide-text">
          So, you want to learn the Planche. Your first step is getting
          comfortable leaning forward with straight arms using the{" "}
          <Link to="/tutorials/planchelean" className="guide-external-link">
            Planche Lean
          </Link>
          . Turn your hands out around 45 degrees on the floor (or use
          parallettes if your wrists feel strained), lock your elbows, rotate
          your biceps forward, and push into the ground so your{" "}
          <strong>scapula stays protracted and depressed</strong>.
        </div>

        <div className="guide-text">
          Pair your leans with{" "}
          <Link to="/tutorials/pseudopu" className="guide-external-link">
            Pseudo Push-ups
          </Link>
          . Pseudo push-ups are one of the best dynamic builders for planche
          because they let you load the exact same forward-leaning shoulder
          angle through a full range of motion. Make sure you hold the lean on
          every rep and fully protract at the top.
        </div>

        <div className="guide-heading">tuck planche</div>
        <div className="guide-text">
          Once you can hold a solid{" "}
          <Link to="/tutorials/planchelean" className="guide-external-link">
            Planche Lean
          </Link>{" "}
          for 15-20 seconds with your shoulders well past your wrists, you're
          ready for the{" "}
          <Link to="/tutorials/tuckpl" className="guide-external-link">
            Tuck Planche
          </Link>
          . Keep your knees tucked tight to your chest and focus on the big
          three cues:{" "}
          <strong>
            straight arms, protracted and depressed scapula, and steady forward
            lean
          </strong>
          .
        </div>

        <div className="guide-text">
          Your goal for the{" "}
          <Link to="/tutorials/tuckpl" className="guide-external-link">
            Tuck Planche
          </Link>{" "}
          is a clean <strong>15 second hold minimum</strong>, counting each hold
          as a set. Don't rush past this stage. Building solid volume here
          conditions your bicep tendons and wrists for the much heavier
          leverages coming next.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">planche ii</div>
        <div className="guide-heading">advanced tuck planche</div>
        <div className="guide-text">
          From a strong tuck, you'll open your knees back so your thighs point
          straight down to the floor in the{" "}
          <Link to="/tutorials/advtuckpl" className="guide-external-link">
            Adv. Tuck Planche
          </Link>
          . Moving your knees away from your chest lengthens the lever arm right
          away, so expect to lean noticeably farther forward to stay balanced.
        </div>

        <div className="guide-text">
          This is also where{" "}
          <strong>flattening your lower back (posterior pelvic tilt)</strong>{" "}
          becomes huge. Just like in the{" "}
          <Link to="/tutorials/hollowbody" className="guide-external-link">
            Hollow Body Hold
          </Link>
          , tuck your tailbone slightly and squeeze your abs so your back stays
          flat instead of arching. Aim for <strong>12-15 seconds</strong> of
          clean holds here.
        </div>

        <div className="guide-heading">planche push-ups</div>
        <div className="guide-text">
          Once your tuck and advanced tuck holds feel stable, start mixing in{" "}
          <Link to="/tutorials/tuckplpu" className="guide-external-link">
            Tuck Planche PU
          </Link>{" "}
          and eventually{" "}
          <Link to="/tutorials/advtuckplpu" className="guide-external-link">
            Adv. Tuck Planche PU
          </Link>
          . Dynamic bent-arm planche work builds raw front delt and upper chest
          strength way faster than static holds alone, and it carries over
          directly to longer holds.
        </div>

        <div className="guide-heading">super advanced tuck</div>
        <div className="guide-text">
          The jump from Adv. Tuck to Straddle Planche is brutal, which is where
          the{" "}
          <Link to="/tutorials/superadvtuckpl" className="guide-external-link">
            Super Adv. Tuck PL
          </Link>{" "}
          comes in. By pushing your knees past a 90 degree hip angle while
          keeping your feet pulled back, you{" "}
          <strong>bridge the gap between Adv. Tuck and Straddle</strong> without
          jumping into a hold you can only survive for 1 second. Build this up
          toward 10-15 seconds while keeping your arms locked.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">planche iii</div>
        <div className="guide-text">
          Disclaimer: you will almost certainly spend the{" "}
          <strong>most time of your entire planche journey</strong> in this
          stage. Progress slows way down here, and that's completely normal.
        </div>

        <div className="guide-heading">straddle planche</div>
        <div className="guide-text">
          The{" "}
          <Link to="/tutorials/straddlepl" className="guide-external-link">
            Straddle Planche
          </Link>{" "}
          is the first progression with fully extended legs, and it's a massive
          milestone. Spreading your legs wide shortens the lever arm compared to
          a full planche, so <strong>straddle flexibility actually helps</strong>{" "}
          here. Keep training holds (aiming for 6-8+ seconds per set), slow
          straddle negatives from handstand, and{" "}
          <Link to="/tutorials/straddleplpu" className="guide-external-link">
            Straddle Planche PU
          </Link>{" "}
          once your base is strong enough.
        </div>

        <div className="guide-heading">half lay & full planche</div>
        <div className="guide-text">
          Once your{" "}
          <Link to="/tutorials/straddlepl" className="guide-external-link">
            Straddle Planche
          </Link>{" "}
          is up around 10-15 seconds, start working the{" "}
          <Link to="/tutorials/halflaypl" className="guide-external-link">
            Half Lay Planche
          </Link>
          . Squeezing your thighs together with bent knees gives you the exact
          torso and hip line of the full skill, making it the closest bridge to
          the{" "}
          <Link to="/tutorials/fullpl" className="guide-external-link">
            Full Planche
          </Link>
          .
        </div>

        <div className="guide-text">
          From there, keep hammering{" "}
          <strong>holds, negatives from handstand, and presses</strong> until
          you can extend your knees all the way into your first clean Full
          Planche. Film yourself from the side regularly so you can catch bent
          arms, high hips, or a sagging lower back before they become habits.
        </div>

        <div className="guide-heading">bands</div>
        <div className="guide-text">
          If you feel stuck between progressions,{" "}
          <strong>resistance bands</strong> are one of the best tools you can
          use. Loop the band around your{" "}
          <strong>waist/hips, in line with your center of gravity</strong>, and
          practice your target hold (like Straddle or Full Planche) for 6-10
          second sets. Start with a band that lets you keep strict form, then
          progressively switch to lighter bands over time until you don't need
          one at all.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">planche wrap-up</div>
        <div className="guide-text">
          The{" "}
          <Link to="/tutorials/fullpl" className="guide-external-link">
            Full Planche
          </Link>{" "}
          takes years of consistent work, smart recovery, and patience with your
          joints, but it's <strong>100% worth it</strong>. Once you unlock it,
          you open the door to elite pushing skills like the{" "}
          <Link to="/tutorials/fullplpu" className="guide-external-link">
            Full Planche PU
          </Link>
          ,{" "}
          <Link to="/tutorials/oapl" className="guide-external-link">
            One Arm Planche
          </Link>
          , and{" "}
          <Link to="/tutorials/maltese" className="guide-external-link">
            Maltese
          </Link>
          .
        </div>
        <div className="guide-text">
          For video tutorials, check out the{" "}
          <Link to="/tutorials/fullpl" className="guide-external-link">
            Full Planche tutorial page
          </Link>
          . Hopefully this guide helps you map out your planche journey. Stay
          patient, protect your wrists and elbows, and good luck!
        </div>
      </div>

      <Footer />
    </>
  );
}
