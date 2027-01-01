import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function BreakingPlateaus() {
  return (
    <>
      <Navbar />
      <div className="guide-hero">
        <div className="guide-hero--title">breaking through plateaus</div>
        <div className="guide-hero--blurb">
          Welcome to the breaking through plateaus guide from WINGS. Learn why
          calisthenics progress stalls, how to spot fatigue vs. weak links, and
          practical ways to get moving again.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">what a plateau actually is</div>

        <div className="guide-text">
          If you train calisthenics long enough, you are going to hit a wall.
          Maybe your{" "}
          <Link to="/tutorials/pullup" className="guide-external-link">
            Pull-up
          </Link>{" "}
          reps haven't budged in a month, your{" "}
          <Link to="/tutorials/straddlepl" className="guide-external-link">
            Straddle Planche
          </Link>{" "}
          hold is stuck at 4 seconds, or your{" "}
          <Link to="/tutorials/weightedpullups" className="guide-external-link">
            Weighted Pull-ups
          </Link>{" "}
          feel heavier than they did two weeks ago. First, take a breath—<strong>plateaus are a completely normal part of getting strong</strong>.
        </div>

        <div className="guide-text">
          Before you overhaul your entire routine, make sure you are actually
          plateaued. Progress in calisthenics is rarely linear, especially once
          you move past beginner skills into A- and S-tier progressions. One bad
          week of sleep, stress, or slightly higher bodyweight can make a skill
          feel way harder than it really is. A true plateau usually means{" "}
          <strong>
            3-4+ weeks of consistent training with zero improvement
          </strong>{" "}
          in reps, hold time, added weight, or form quality—which is why
          tracking your sessions in a log (as covered in{" "}
          <Link to="/training/progoverload" className="guide-external-link">
            Progressive Overload
          </Link>
          ) is so important.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">fatigue vs. under-training</div>

        <div className="guide-text">
          When progress stalls, the problem almost always falls into one of two
          buckets:{" "}
          <strong>
            you are carrying too much fatigue, or you aren't giving your body
            enough new stimulus
          </strong>
          . Most dedicated calisthenics athletes actually fall into the first
          bucket.
        </div>

        <div className="guide-text">
          If you feel sluggish during warm-ups, your joints feel achy, your
          holds are getting shorter, and you're grinding every set to failure,
          you don't need to train harder—you need a <strong>deload week</strong>
          . Cut your working sets by roughly 40-50% (or drop intensity slightly
          and stop well short of failure) for 5-7 days while keeping your normal
          movement patterns. Often, once accumulated fatigue clears out, you
          come back the following week and hit a new PR immediately. Check out{" "}
          <Link to="/training/restandrecovery" className="guide-external-link">
            Rest & Recovery
          </Link>{" "}
          for more on managing recovery.
        </div>

        <div className="guide-text">
          On the other hand, if you feel completely fresh every session, never
          push close to failure, or repeat the exact same comfortable reps week
          after week, you're simply{" "}
          <strong>not overloading hard enough</strong>. Aim to take your main
          working sets to roughly 80-90% effort (1-2 reps or seconds in reserve)
          and actively try to beat your logbook by a rep, a second, or a small
          jump in leverage.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">bridging big progression jumps</div>

        <div className="guide-text">
          In the gym, breaking a plateau can be as simple as adding 2.5 lb to
          the bar. In bodyweight calisthenics, jumping from one progression to
          the next—like{" "}
          <Link to="/tutorials/advtuckpl" className="guide-external-link">
            Adv. Tuck Planche
          </Link>{" "}
          to{" "}
          <Link to="/tutorials/straddlepl" className="guide-external-link">
            Straddle Planche
          </Link>
          , or{" "}
          <Link to="/tutorials/archerpullup" className="guide-external-link">
            Archer Pull-up
          </Link>{" "}
          to{" "}
          <Link to="/tutorials/oacoap" className="guide-external-link">
            OAC/OAP
          </Link>
          —can feel like jumping 30% in difficulty overnight.
        </div>

        <div className="guide-text">
          When you're stuck in that awkward middle ground,{" "}
          <strong>shrink the jump</strong>:
          <ul>
            <li>
              <strong>Use resistance bands or pulleys:</strong> Loop a band
              around your hips for static holds like{" "}
              <Link to="/tutorials/fullfl" className="guide-external-link">
                Full Front Lever
              </Link>{" "}
              or{" "}
              <Link to="/tutorials/fullpl" className="guide-external-link">
                Full Planche
              </Link>
              , or use a band/pulley for{" "}
              <Link to="/tutorials/assistedoac" className="guide-external-link">
                Assisted OAC
              </Link>{" "}
              and{" "}
              <Link to="/tutorials/assistedoap" className="guide-external-link">
                Assisted OAP
              </Link>
              . Work in the 6-10 second or 4-6 rep range, then step down to
              lighter assistance over time.
            </li>
            <li>
              <strong>Add slow negatives (eccentrics):</strong> Lowering slowly
              from the top of a harder progression builds the exact strength and
              body awareness you need to eventually hold or pull it.
            </li>
            <li>
              <strong>Mix in weighted basics:</strong> Building stronger{" "}
              <Link
                to="/tutorials/weightedpullups"
                className="guide-external-link"
              >
                Weighted Pull-ups
              </Link>{" "}
              or weighted dips gives you linear, measurable overload that
              carries straight back into your bodyweight skills.
            </li>
            <li>
              <strong>Accumulate volume with clusters:</strong> Instead of
              burning out on one ugly max attempt, do more clean submaximal sets
              (for example, 5-6 clean sets of 5-6 seconds instead of 2 sloppy
              sets to failure).
            </li>
          </ul>
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">fix your weak links and form</div>

        <div className="guide-text">
          Sometimes a plateau has nothing to do with effort—it's a{" "}
          <strong>specific weak link or form leak</strong> holding back the
          entire skill. In compound calisthenics skills, your chain is only as
          strong as its weakest muscle or joint:
          <ul>
            <li>
              Stuck on{" "}
              <Link to="/tutorials/fullfl" className="guide-external-link">
                Full Front Lever
              </Link>{" "}
              or{" "}
              <Link to="/tutorials/fltouch" className="guide-external-link">
                Front Lever Touch
              </Link>
              ? Your lats might be strong enough while your{" "}
              <strong>scapular retraction, rear delts, or core</strong> are
              giving out first.
            </li>
            <li>
              Stuck on{" "}
              <Link
                to="/tutorials/cleanmuscleup"
                className="guide-external-link"
              >
                Clean Muscle-Up
              </Link>
              ? You might have plenty of pull-up reps, but lack{" "}
              <strong>explosive waist-height pull power</strong> or false-grip
              transition strength.
            </li>
            <li>
              Stuck on planche progressions? Tight wrists, weak{" "}
              <strong>bicep tendon conditioning</strong>, or an arched lower
              back might be bleeding force out of every hold (see{" "}
              <Link
                to="/training/conditioningactivation"
                className="guide-external-link"
              >
                Conditioning & Activation
              </Link>
              ).
            </li>
          </ul>
        </div>

        <div className="guide-text">
          <strong>Film your sets from the side</strong> and compare them against
          the good and bad form cues on each tutorial page. Cleaning up a small
          form leak—like locking out your elbows, keeping your scapula properly
          set, or stopping a hip pike—often unlocks weeks of stalled progress.
          If one specific muscle is lagging behind, adding 2-3 sets of targeted
          accessory or gym isolation work at the end of your workout (as
          discussed in{" "}
          <Link
            to="/training/gymvscalisthenics"
            className="guide-external-link"
          >
            Gym vs Calisthenics
          </Link>
          ) can patch the gap fast.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">
          adjust volume, frequency, or exercise order
        </div>

        <div className="guide-text">
          If your recovery and form are already solid, look at how your training
          week is structured:
          <ul>
            <li>
              <strong>Put your priority skill first:</strong> Always train the
              skill you want to break through right after your warm-up, when
              your nervous system and muscles are completely fresh.
            </li>
            <li>
              <strong>Stop chasing too many skills at once:</strong> Trying to
              peak planche, front lever, OAP, and handstand push-ups all in the
              same block spreads your recovery too thin. Pick{" "}
              <strong>1 primary push skill and 1 primary pull skill</strong> to
              prioritize, and put other skills on maintenance.
            </li>
            <li>
              <strong>Tweak frequency or rep ranges:</strong> If you only hit a
              skill once a week, bumping it to 2-3 focused sessions per week
              builds neuromuscular efficiency much faster. Conversely, if you've
              been stuck hammering 3-5 rep max strength work for months,
              spending 4-6 weeks in a slightly higher-rep hypertrophy phase
              (8-12 reps) builds fresh muscle mass that raises your strength
              ceiling.
            </li>
          </ul>
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">check the basics outside the gym</div>

        <div className="guide-text">
          Finally, never ignore what happens during the other 23 hours of the
          day. <strong>Sleep, protein, calories, and bodyweight</strong> quietly
          make or break calisthenics progress. If you're sleeping 5 hours a
          night or missing your protein target, your body can't adapt to the
          training you're already doing—check{" "}
          <Link
            to="/training/generalnutrition"
            className="guide-external-link"
          >
            General Nutrition
          </Link>{" "}
          to make sure your diet actually supports recovery.
        </div>

        <div className="guide-text">
          Also keep an eye on body composition: gaining a few extra pounds of
          bodyweight can temporarily make relative-strength skills like levers,
          planches, and one-arm pull-ups feel stuck even while your raw strength
          is still climbing.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">putting it into action</div>

        <div className="guide-text">
          Next time you hit a plateau, don't panic and program-hop every week.
          Run through a simple checklist:{" "}
          <strong>
            verify it's a real 3-4 week stall in your logbook, take a deload if
            you're beat up, film your form to spot weak links, shrink the
            progression jump with bands/negatives/weighted work, and audit your
            sleep and nutrition.
          </strong>{" "}
          Change one variable at a time, give it 3-4 weeks to work, and stay
          patient—every big calisthenics milestone sits on the other side of a
          stubborn plateau.
        </div>
      </div>

      <Footer />
    </>
  );
}
