import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function TrainingLegs() {
  return (
    <>
      <Navbar />
      <div className="guide-hero">
        <div className="guide-hero--title">training legs</div>
        <div className="guide-hero--blurb">
          Welcome to the Training Legs guide from WINGS. Learn how to structure
          calisthenics leg workouts, balance quads and hamstrings, manage knee
          stress, and fit legs into your split.
        </div>
      </div>

      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">
          why calisthenics athletes skip legs (and why you shouldn't)
        </div>

        <div className="guide-text">
          Let’s address the elephant in the room: in calisthenics,{" "}
          <strong>leg training has a weird reputation</strong>. Some athletes
          skip legs because they think heavier legs will make skills like the{" "}
          <Link to="/tutorials/fullfl" className="guide-external-link">
            Full Front Lever
          </Link>{" "}
          or{" "}
          <Link to="/tutorials/fullpl" className="guide-external-link">
            Full Planche
          </Link>{" "}
          harder. Others try bodyweight squats, realize 30 reps feels like
          cardio, and assume you can’t train legs effectively without a
          barbell.
        </div>

        <div className="guide-text">
          Both ideas miss the mark. First, training your legs for strength and
          athleticism won’t suddenly turn you into a heavyweight bodybuilder
          overnight—your bodyweight is controlled mostly by your diet (see{" "}
          <Link to="/training/generalnutrition" className="guide-external-link">
            General Nutrition
          </Link>
          ). Second, strong legs, hips, and glutes give you a{" "}
          <strong>healthier, more athletic body</strong>, protect your knees and
          lower back, and make you better at jumping, sprinting, and every
          sport outside the park. Even if upper-body skills are your top
          priority, skipping legs altogether is a fast way to build an
          unbalanced physique and fragile joints.
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">balancing quads, glutes, and hamstrings</div>

        <div className="guide-text">
          The biggest programming mistake in bodyweight leg training is doing{" "}
          <strong>nothing but quad-dominant squats</strong>. Standard squats,{" "}
          <Link to="/tutorials/pistolsquat" className="guide-external-link">
            Pistol Squats
          </Link>
          ,{" "}
          <Link to="/tutorials/reversenordic" className="guide-external-link">
            Reverse Nordic Curls
          </Link>
          , and{" "}
          <Link to="/tutorials/sissysquat" className="guide-external-link">
            Sissy Squats
          </Link>{" "}
          all hit your quads hard—and if you never train the back of your legs,
          you end up with tight hips, lagging glutes, and weak hamstrings.
        </div>

        <div className="guide-text">
          A complete calisthenics leg workout covers three movement buckets:
          <ul>
            <li>
              <strong>Unilateral Squat (Quads + Glutes):</strong> Pick one
              primary single-leg squat matched to your level, such as{" "}
              <Link to="/tutorials/splitsquat" className="guide-external-link">
                Split Squat
              </Link>
              ,{" "}
              <Link to="/tutorials/bulgariansplitsquat" className="guide-external-link">
                Bulgarian Split Squat
              </Link>
              ,{" "}
              <Link to="/tutorials/assistedpistolsquat" className="guide-external-link">
                Assisted Pistol Squat
              </Link>
              ,{" "}
              <Link to="/tutorials/pistolsquat" className="guide-external-link">
                Pistol Squat
              </Link>
              ,{" "}
              <Link to="/tutorials/shrimpsquat" className="guide-external-link">
                Shrimp Squat
              </Link>
              , or{" "}
              <Link to="/tutorials/dragonpistolsquat" className="guide-external-link">
                Dragon Pistol Squat
              </Link>
              .
            </li>
            <li>
              <strong>Posterior Chain (Hamstrings + Glutes):</strong> Always
              pair your squats with a dedicated hamstring movement. The{" "}
              <Link to="/tutorials/nordiccurl" className="guide-external-link">
                Nordic Curl
              </Link>{" "}
              (or eccentric/band-assisted variations), sliding leg curls, ring
              hamstring curls, or single-leg glute bridges keep the back of
              your legs just as strong as the front.
            </li>
            <li>
              <strong>Stretched-Quad / Knee Conditioning & Calves:</strong>{" "}
              Adding 2-3 sets of{" "}
              <Link to="/tutorials/reversenordic" className="guide-external-link">
                Reverse Nordic Curls
              </Link>{" "}
              or{" "}
              <Link to="/tutorials/sissysquat" className="guide-external-link">
                Sissy Squats
              </Link>{" "}
              builds deep knee-tendon resilience and rectus femoris strength,
              and finishing with single-leg calf raises takes five minutes
              while protecting your ankles.
            </li>
          </ul>
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">warm-up and joint prep</div>

        <div className="guide-text">
          Your knees and ankles take high shear and flexion forces during deep
          single-leg squats and kneeling curls, so{" "}
          <strong>never jump straight into cold working sets</strong>. Spend
          5-8 minutes warming up before your first main set:
          <ul>
            <li>
              <strong>Ankles:</strong> Knee-over-toe ankle rocks (10-15 per
              side) and light calf raises.
            </li>
            <li>
              <strong>Hips & Glutes:</strong> Leg swings, deep squat sits with
              gentle knee pushes, and 1-2 sets of glute bridges to wake up the
              posterior chain.
            </li>
            <li>
              <strong>Knees:</strong> A quick set of controlled{" "}
              <Link to="/tutorials/squat" className="guide-external-link">
                Bodyweight Squats
              </Link>{" "}
              or partial-range lunges before loading your hardest variation.
            </li>
          </ul>
        </div>

        <div className="guide-text">
          If you are working toward skills like the{" "}
          <Link to="/tutorials/pistolsquat" className="guide-external-link">
            Pistol Squat
          </Link>{" "}
          or{" "}
          <Link to="/tutorials/dragonpistolsquat" className="guide-external-link">
            Dragon Pistol Squat
          </Link>
          , pair this warm-up with 2-3 minutes of ankle dorsiflexion or 90/90
          hip mobility work (see{" "}
          <Link to="/training/conditioningactivation" className="guide-external-link">
            Conditioning & Activation
          </Link>
          ).
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">structuring a leg workout</div>

        <div className="guide-text">
          Just like the principles in{" "}
          <Link to="/training/beginnerworkout" className="guide-external-link">
            Structuring a Calisthenics Workout (Beginner)
          </Link>{" "}
          and{" "}
          <Link to="/training/intermediateworkout" className="guide-external-link">
            Structuring a Calisthenics Workout (Intermediate)
          </Link>
          ,{" "}
          <strong>
            frontload your hardest, most technical exercise first
          </strong>{" "}
          while your nervous system and stabilizers are fresh:
          <ol>
            <li>
              <strong>Main Strength / Skill Exercise (3-4 sets of 4-8 reps per leg):</strong>{" "}
              Your toughest squat progression (for example, Pistol Squats,
              Shrimp Squats, or Dragon Pistol Squats). Rest{" "}
              <strong>3-4 minutes</strong> between sets so balance and power
              stay sharp.
            </li>
            <li>
              <strong>Posterior Chain Exercise (3-4 sets of 5-8 reps):</strong>{" "}
              Nordic Curl progressions, ring hamstring curls, or
              weighted/single-leg hip hinges. Rest <strong>2-3 minutes</strong>{" "}
              between sets.
            </li>
            <li>
              <strong>Secondary Quad / Hypertrophy Exercise (3 sets of 8-12 reps):</strong>{" "}
              Bulgarian Split Squats, Reverse Nordic Curls, or Sissy Squats to
              accumulate quality volume with less balance limitation. Rest{" "}
              <strong>2-3 minutes</strong>.
            </li>
            <li>
              <strong>Accessory / Mobility Finisher (2-3 sets of 10-15 reps):</strong>{" "}
              Single-leg calf raises, tibialis raises, or seated hip-flexor
              compression lifts.
            </li>
          </ol>
        </div>

        <div className="guide-text">
          Always start unilateral sets with your <strong>weaker leg first</strong>
          , then match that exact rep count with your stronger leg. That simple
          rule wipes out side-to-side imbalances automatically.
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">training for strength and explosiveness</div>

        <div className="guide-text">
          If your main goal is lever skills like the{" "}
          <Link to="/tutorials/fullfl" className="guide-external-link">
            Full Front Lever
          </Link>{" "}
          or{" "}
          <Link to="/tutorials/fullpl" className="guide-external-link">
            Full Planche
          </Link>{" "}
          and you don't want your legs to grow much, you can still train them.
          The idea is to{" "}
          <strong>
            prioritize strength, explosiveness, and tendon strength over
            hypertrophy
          </strong>
          . Keep the volume low, keep each rep fast and high quality, and avoid
          grinding out lots of reps to failure.
        </div>

        <div className="guide-text">
          <ul>
            <li>
              <strong>Plyometrics (3-4 sets of 3-5 reps):</strong> Squat jumps,
              broad jumps, box jumps, split-squat jumps, and pogo hops train
              your legs to produce force quickly and load your tendons in a
              springy way. Do these first while you're fresh, rest 2-3 minutes
              between sets, and stop a set as soon as your jumps get lower or
              sloppier.
            </li>
            <li>
              <strong>Low-rep strength (3 sets of 3-5 reps per leg):</strong>{" "}
              Use a hard variation like the{" "}
              <Link to="/tutorials/pistolsquat" className="guide-external-link">
                Pistol Squat
              </Link>{" "}
              or{" "}
              <Link to="/tutorials/shrimpsquat" className="guide-external-link">
                Shrimp Squat
              </Link>
              , or add weight to a{" "}
              <Link to="/tutorials/bulgariansplitsquat" className="guide-external-link">
                Bulgarian Split Squat
              </Link>
              . Drive up as fast as you can with good control, and leave a rep
              or two in the tank.
            </li>
            <li>
              <strong>Tendon strength:</strong> Slow, controlled{" "}
              <Link to="/tutorials/nordiccurl" className="guide-external-link">
                Nordic Curls
              </Link>{" "}
              and{" "}
              <Link to="/tutorials/reversenordic" className="guide-external-link">
                Reverse Nordic Curls
              </Link>
              , plus isometric holds like a wall sit or a single-leg calf raise
              hold, build up your knee and Achilles tendons. Keep these to a
              couple of sets.
            </li>
          </ul>
        </div>

        <div className="guide-text">
          Start plyometrics with easy two-leg jumps and soft landings, and only
          move to single-leg jumps once those feel solid. One or two short
          sessions a week is plenty. This approach{" "}
          <strong>limits muscle growth rather than preventing it completely</strong>
          , and your diet still plays the biggest role in how much weight you
          gain.
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">fitting legs into your weekly split</div>

        <div className="guide-text">
          How often you train legs depends on your split and your goals (check
          out{" "}
          <Link to="/training/fullbodyvssplit" className="guide-external-link">
            Full Body vs Split Training
          </Link>
          ):
          <ul>
            <li>
              <strong>Full-Body (3x/week):</strong> Include 1-2 leg exercises
              per session—for example, alternating a unilateral squat +
              hamstring exercise on Day A and a Bulgarian Split Squat + Reverse
              Nordic Curl on Day B. Keep sets moderate (3 sets per exercise) so
              you stay fresh for upper-body skills.
            </li>
            <li>
              <strong>Upper / Lower Split (4x/week):</strong> Dedicate 2 days
              per week specifically to legs and core. This is ideal if you want
              serious lower-body strength, athleticism, or muscle without
              cramming legs at the end of an exhausting push or pull session.
            </li>
            <li>
              <strong>Push / Pull / Legs (3-6x/week):</strong> Run 1-2 dedicated
              leg days per week. Even{" "}
              <strong>one focused, hard leg session per week</strong> is enough
              to maintain and steadily build calisthenics leg skills if your
              main focus is upper-body statics.
            </li>
          </ul>
        </div>

        <div className="guide-text">
          Avoid scheduling a brutal leg day right before a heavy skill session
          where you need fresh core and lower-body tension, and respect{" "}
          <Link to="/training/restandrecovery" className="guide-external-link">
            Rest & Recovery
          </Link>
          —eccentric-heavy exercises like Nordic Curls and Reverse Nordics
          cause real soreness at first, so start with lower volume (2-3 sets)
          and build up over a few weeks.
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">progressing beyond bodyweight</div>

        <div className="guide-text">
          Bodyweight progressions will take your legs a long way, especially
          through unilateral leverage and deep knee flexion. Eventually,
          though, your legs are huge muscles—and once you can cleanly rep out
          12+{" "}
          <Link to="/tutorials/bulgariansplitsquat" className="guide-external-link">
            Bulgarian Split Squats
          </Link>{" "}
          or 8-10{" "}
          <Link to="/tutorials/pistolsquat" className="guide-external-link">
            Pistol Squats
          </Link>{" "}
          per side,{" "}
          <strong>
            adding external load is the simplest way to keep progressively
            overloading
          </strong>{" "}
          (see{" "}
          <Link to="/training/progoverload" className="guide-external-link">
            Progressive Overload
          </Link>
          ).
        </div>

        <div className="guide-text">
          You don’t need a full commercial gym to do this. Holding a single
          dumbbell, kettlebell, or loaded backpack during Bulgarian Split
          Squats, Pistol Squats, or Shrimp Squats lets you add small,
          measurable weight jumps week after week. If you do have gym access,
          blending calisthenics leg skills with barbell squats, Romanian
          deadlifts, or leg curls (hybrid training) gives you the best of both
          worlds:{" "}
          <strong>
            maximal raw lower-body strength plus bodyweight balance, mobility,
            and control
          </strong>
          .
        </div>
      </div>
      <LineDivider />

      <div className="guide-container">
        <div className="guide-heading">conclusion</div>

        <div className="guide-text">
          Training legs in calisthenics doesn’t have to be complicated or take
          hours away from your upper-body skills. Pick{" "}
          <strong>
            one unilateral squat progression, one posterior-chain exercise, and
            one knee-conditioning or hypertrophy movement
          </strong>
          , train them consistently 1-2 times a week with full range of motion,
          and progress patiently. Your knees, balance, and overall athleticism
          will thank you. Happy training!
        </div>
      </div>
      <Footer />
    </>
  );
}
