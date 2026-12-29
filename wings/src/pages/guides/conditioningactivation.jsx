import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function ConditioningActivation() {
  return (
    <>
      <Navbar />
      <div className="guide-hero">
        <div className="guide-hero--title">conditioning & activation</div>
        <div className="guide-hero--blurb">
          Welcome to the conditioning & activation guide from WINGS. This guide
          will cover why joint and tendon conditioning matters in calisthenics,
          how to condition your wrists, elbows, and shoulders, how to warm up
          and activate before a session, and how to fit all of this into your
          training.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">why conditioning matters</div>

        <div className="guide-text">
          In calisthenics, your muscles usually get stronger faster than your
          joints can keep up. Muscles adapt in <strong>weeks</strong>, while
          tendons and connective tissue adapt over <strong>months</strong>. That
          gap matters a lot more in calisthenics than in typical gym training,
          because straight-arm skills like the{" "}
          <Link to="/tutorials/planchelean" className="guide-external-link">
            Planche Lean
          </Link>
          ,{" "}
          <Link to="/tutorials/tuckpl" className="guide-external-link">
            Tuck Planche
          </Link>
          , and{" "}
          <Link to="/tutorials/fullfl" className="guide-external-link">
            Full Front Lever
          </Link>{" "}
          put heavy leverage forces directly through locked joints.
        </div>

        <div className="guide-text">
          Because of this, skipping conditioning is one of the fastest ways to
          end up with nagging wrist, elbow, or shoulder pain. Conditioning isn't
          flashy, and it won't feel as fun as chasing new skills. But{" "}
          <strong>healthy joints</strong> are what let you stay consistent month
          after month instead of getting forced into weeks off training.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">wrist conditioning</div>

        <div className="guide-text">
          Almost every pushing skill puts your bodyweight onto extended wrists,
          from{" "}
          <Link to="/tutorials/pushup" className="guide-external-link">
            Push-ups
          </Link>{" "}
          and{" "}
          <Link to="/tutorials/handstand" className="guide-external-link">
            Handstands
          </Link>{" "}
          all the way to{" "}
          <Link to="/tutorials/planchelean" className="guide-external-link">
            Planche Leans
          </Link>
          . There aren't big muscles inside the wrist itself. What you're
          actually training are the{" "}
          <strong>forearm flexors, extensors, and connective tissue</strong>{" "}
          that control your hand and support load at end-range positions.
        </div>

        <div className="guide-text">
          Simple drills go a long way here. On all fours, practice wrist rocks
          and pulses with your fingers spread forward, turned out at 45 degrees,
          and gentle back-of-hand rocks. Add first-knuckle raises (wrist
          push-ups on knees) and bear planks or light planche leans to gradually
          build load tolerance. Parallettes are also super helpful for keeping a
          neutral wrist angle during hard push sessions, though doing light
          floor wrist work over time is still worth it so your wrists don't stay
          a weak link.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">elbow & bicep tendon conditioning</div>

        <div className="guide-text">
          Straight-arm skills put serious tension on the bicep tendon and the
          tendons around the inside and outside of the elbow. Planche
          progressions, the Back Lever, and{" "}
          <Link to="/tutorials/fullfl" className="guide-external-link">
            Front Lever
          </Link>{" "}
          work all demand locked elbows under heavy leverage. High-volume
          bent-arm work like{" "}
          <Link to="/tutorials/pullup" className="guide-external-link">
            Pull-ups
          </Link>{" "}
          and{" "}
          <Link to="/tutorials/dip" className="guide-external-link">
            Dips
          </Link>{" "}
          can irritate the elbows too if you ramp up volume too quickly.
        </div>

        <div className="guide-text">
          The key to elbow conditioning is{" "}
          <strong>gradual exposure, not maxing out early</strong>. Build a base
          with submaximal straight-arm holds like{" "}
          <Link to="/tutorials/planchelean" className="guide-external-link">
            Planche Leans
          </Link>
          ,{" "}
          <Link to="/tutorials/deadhang" className="guide-external-link">
            Deadhangs
          </Link>
          , and{" "}
          <Link to="/tutorials/activehang" className="guide-external-link">
            Active Hangs
          </Link>{" "}
          where you can hold cleanly for <strong>15-30 seconds</strong> instead
          of barely surviving a 2 second max attempt. Mixing in slow, controlled
          eccentrics or light higher-rep isolation work (like light bicep curls
          or band triceps extensions) is another easy way to build tendon
          capacity over time.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">shoulder & scapula conditioning</div>

        <div className="guide-text">
          Your shoulder is the most mobile joint in your upper body, which is
          great for calisthenics skills, but it also means it relies heavily on
          stability. Almost every skill depends on{" "}
          <strong>scapular control</strong>: protraction and depression for
          planche, retraction and neutral positioning for front lever, and
          elevation for the{" "}
          <Link to="/tutorials/handstand" className="guide-external-link">
            Handstand
          </Link>
          .
        </div>

        <div className="guide-text">
          Solid staples for shoulder conditioning are{" "}
          <Link to="/tutorials/scapulapullup" className="guide-external-link">
            Scapula Pull-ups
          </Link>
          , scapular push-ups,{" "}
          <Link to="/tutorials/activehang" className="guide-external-link">
            Active Hangs
          </Link>
          , and light rotator cuff work like band pull-aparts, external
          rotations, or shoulder dislocates with a band or broomstick.
          Strengthening these stabilizers doesn't just keep your shoulders
          feeling good; it directly cleans up your form on harder skills.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">warm-up & activation</div>

        <div className="guide-text">
          It helps to separate conditioning (building long-term joint and tendon
          strength) from warm-up and activation (getting blood flowing,
          loosening up joints, and waking up the right muscles right before you
          train). You don't need a 30-minute routine that you'll eventually
          start skipping. A focused <strong>5-10 minute warm-up</strong> before
          every session is plenty:
          <ul>
            <li>
              Joint mobility (1-2 minutes): Wrist circles, elbow circles, arm
              circles, and quick dynamic stretches for the joints you're about
              to train.
            </li>
            <li>
              Targeted activation (3-4 minutes): Wrist rocks and scapular
              push-ups on push days;{" "}
              <Link to="/tutorials/activehang" className="guide-external-link">
                Active Hangs
              </Link>
              ,{" "}
              <Link
                to="/tutorials/scapulapullup"
                className="guide-external-link"
              >
                Scapula Pull-ups
              </Link>
              , and band pull-aparts on pull days.
            </li>
            <li>
              Ramp-up sets (2-3 minutes): 1-2 easy sets of a lighter
              progression, like{" "}
              <Link to="/tutorials/pushup" className="guide-external-link">
                Push-ups
              </Link>{" "}
              or light{" "}
              <Link to="/tutorials/planchelean" className="guide-external-link">
                Planche Leans
              </Link>{" "}
              before harder planche work, or{" "}
              <Link to="/tutorials/invertedrow" className="guide-external-link">
                Inverted Rows
              </Link>{" "}
              before front lever work.
            </li>
          </ul>
          Keep your warm-up and activation light and crisp, not fatiguing. The
          goal is to feel warm and locked in for your first working set, not
          tired before the workout even starts.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">
          fitting conditioning into your training
        </div>

        <div className="guide-text">
          Warm-up and activation always go at the start of every session.
          Dedicated joint and tendon conditioning, on the other hand, works best
          at the end of your workout (or on a lighter day), about{" "}
          <strong>2-3 times per week</strong>. Doing heavy conditioning right
          before skill work will fatigue your forearms and stabilizers and drag
          down the quality of your main sets.
        </div>

        <div className="guide-text">
          Approach conditioning with the same{" "}
          <Link to="/training/progoverload" className="guide-external-link">
            Progressive Overload
          </Link>{" "}
          mindset as the rest of your training, just on a slower timeline. Add a
          few seconds to a hold, increase reps, or lean slightly farther forward
          over weeks rather than forcing big jumps in a single session.
        </div>

        <div className="guide-text">
          Finally, pay attention to how your joints respond. Mild muscle burn or
          light tension during conditioning is normal, but sharp joint pain,
          pinching, or pain that lingers and gets worse from session to session
          is a warning sign to back off intensity or volume and prioritize{" "}
          <Link to="/training/restandrecovery" className="guide-external-link">
            Rest & Recovery
          </Link>
          . Tendon irritation is much easier to calm down early than after
          pushing through it for months. If pain sticks around even after
          backing off and resting, get it checked out by a physical therapist or
          qualified medical professional.
        </div>
      </div>

      <Footer />
    </>
  );
}
