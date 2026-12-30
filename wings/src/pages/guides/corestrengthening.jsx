import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function CoreStrengthening() {
  return (
    <>
      <Navbar />
      <div className="guide-hero">
        <div className="guide-hero--title">strengthening your core</div>
        <div className="guide-hero--blurb">
          Welcome to the Strengthening your Core guide from WINGS. Learn how the core powers calisthenics skills, the key movement patterns to train, and how to program core yourself.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">why core matters in calisthenics</div>
        <div className="guide-text">
          When most people hear "core training," they immediately picture grinding out 100 crunches on a bedroom floor until their abs burn. In calisthenics, that is not how your core actually works.
        </div>
        <div className="guide-text">
          Every major calisthenics skill—whether it’s a <Link to="/tutorials/handstand" className="guide-external-link">Handstand</Link>, <Link to="/tutorials/fullfl" className="guide-external-link">Full Front Lever</Link>, <Link to="/tutorials/fullpl" className="guide-external-link">Full Planche</Link>, <Link to="/tutorials/ninetydegpu" className="guide-external-link">90 Degree PU</Link>, or <Link to="/tutorials/oaflag" className="guide-external-link">OA Flag</Link>—uses your core as a force-transfer bridge connecting your upper body to your lower body. If your core sags, pikes, or twists under tension, force leaks out of the chain and your shoulders or lats have to work twice as hard just to hold the line. A strong core doesn’t just give you cleaner lines and better aesthetics; it directly unlocks harder progressions and protects your lower back.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">what "core" actually includes</div>
        <div className="guide-text">
          Your core is much more than just your six-pack (rectus abdominis). To build real calisthenics strength, you want to develop four key areas together:
        </div>
        <div className="guide-text">
          <strong>Anterior Core (Abs & Deep Stabilizers):</strong> Resists lower-back arching (anti-extension) and drives posterior pelvic tilt (PPT)—the tucked-pelvis position you need for handstands, planches, and hollow body holds.
        </div>
        <div className="guide-text">
          <strong>Hip Flexors & Compression:</strong> Pulls your legs tightly toward your torso. Compression strength is mandatory for <Link to="/tutorials/lsit" className="guide-external-link">L-sit</Link>, <Link to="/tutorials/vsit" className="guide-external-link">V-sit</Link>, and both the <Link to="/tutorials/bentarmpress" className="guide-external-link">Bent Arm Press to HS</Link> and <Link to="/tutorials/straightarmpress" className="guide-external-link">Straight Arm Press to HS</Link>.
        </div>
        <div className="guide-text">
          <strong>Obliques (Lateral & Rotational Control):</strong> Keeps your torso from twisting or folding sideways during unilateral skills like <Link to="/tutorials/assistedoahs" className="guide-external-link">Assisted OAHS</Link>, <Link to="/tutorials/oaflag" className="guide-external-link">OA Flag</Link>, and human flag work.
        </div>
        <div className="guide-text">
          <strong>Lower Back & Posterior Core (Back Extensors & Glutes):</strong> Works opposite your abs to stabilize your spine in horizontal holds like front levers, back levers, and 90-degree holds.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">the four core patterns to build around</div>
        <div className="guide-text">
          Instead of doing five random ab exercises that all train the exact same motion, build your core work around four distinct patterns:
        </div>
        <div className="guide-text">
          <strong>Anti-Extension (Straight-Body Tension):</strong> Exercises like the <Link to="/tutorials/hollowbody" className="guide-external-link">Hollow Body Hold</Link>, ab-wheel rollouts, and the <Link to="/tutorials/dragonflag" className="guide-external-link">Dragon Flag</Link>. These directly carry over to handstands, planches, and front levers because they teach you to lock your ribs down and squeeze your glutes under heavy leverage.
        </div>
        <div className="guide-text">
          <strong>Compression & Flexion:</strong> Exercises like <Link to="/tutorials/lsitcompression" className="guide-external-link">L-sit Compression</Link>, <Link to="/tutorials/lsit" className="guide-external-link">L-sit</Link>, hanging leg raises, and <Link to="/tutorials/situp" className="guide-external-link">Sit-ups</Link>. These build active hip-flexor and lower-ab strength so you can lift and hold your legs cleanly in front of you.
        </div>
        <div className="guide-text">
          <strong>Anti-Rotation & Lateral Stability:</strong> Side planks (and elevated/weighted variations), windshield wipers, and suitcase holds. These train your obliques to resist twisting and side-bending.
        </div>
        <div className="guide-text">
          <strong>Posterior Chain / Lower Back:</strong> Reverse hyperextensions, arch body holds, and glute bridges. Never ignore the back side of your torso—strong spinal extensors keep your core balanced and resilient.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">applying progressive overload to core</div>
        <div className="guide-text">
          One of the biggest reasons people never build a genuinely strong core is that they train core like cardio instead of strength. Doing 3 minutes of easy planks or 50 mindless crunches builds endurance, not the high-tension strength needed for A- and S-tier calisthenics skills.
        </div>
        <div className="guide-text">
          Treat your core just like your push and pull training (see <Link to="/training/progoverload" className="guide-external-link">Progressive Overload</Link>):
        </div>
        <div className="guide-text">
          For dynamic core exercises (like hanging leg raises, Dragon Flag reps, or ab-wheel rollouts), pick a progression hard enough that 4-8 clean reps feels challenging for strength, or 8-12 reps for hypertrophy/volume.
        </div>
        <div className="guide-text">
          For isometric core holds (like Hollow Body Holds, L-sits, or Dragon Flag holds), aim for 8-20 second quality holds at a challenging leverage—and remember that each hold counts as a set, never a rep. Once a hold gets easy past 25-30 seconds, move to a harder leverage (for example, extending your arms overhead, straightening your legs, or adding light ankle weights) instead of just holding forever.
        </div>
        <div className="guide-text">
          <strong>Prioritize form over ego:</strong> In core work, cheating with an arched lower back or swinging momentum completely defeats the purpose. Film your sets occasionally to make sure your lower back stays flat in hollow holds and your hips stay fully extended in dragon flags.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">fitting core into your own workout</div>
        <div className="guide-text">
          Just like we explain in <Link to="/training/beginnerworkout" className="guide-external-link">Structuring a Calisthenics Workout (Beginner)</Link> and <Link to="/training/intermediateworkout" className="guide-external-link">Structuring a Calisthenics Workout (Intermediate)</Link>, there is no single universal core workout plan. How much dedicated core work you need depends on your current level, your target skills, and how much indirect core work your main exercises already give you.
        </div>
        <div className="guide-text">
          Here are simple principles to build your own setup:
        </div>
        <div className="guide-text">
          <strong>Place heavy core work at the end of your session:</strong> Never exhaust your abs and hip flexors right before heavy handstand, planche, or front lever work—fatiguing your core first will ruin your body alignment on your main skills. Light activation (like 1-2 short hollow body holds during your warm-up, as covered in <Link to="/training/conditioningactivation" className="guide-external-link">Conditioning & Activation</Link>) is great; hard sets belong at the end.
        </div>
        <div className="guide-text">
          <strong>Pick 1-2 exercises per session, 2-3 times per week:</strong> You don’t need a 45-minute ab circuit. Choosing one anti-extension exercise and one compression or oblique exercise for 3-4 quality sets each at the end of a workout is plenty for most athletes.
        </div>
        <div className="guide-text">
          <strong>Match your core work to your target skills:</strong> Chasing <Link to="/tutorials/straightarmpress" className="guide-external-link">Straight Arm Press to HS</Link> or L-sit/<Link to="/tutorials/vsit" className="guide-external-link">V-sit</Link>? Bias your core slots toward compression lifts and L-sit holds. Chasing levers, <Link to="/tutorials/ninetydegpu" className="guide-external-link">90 Degree PU</Link>, or <Link to="/tutorials/handstand" className="guide-external-link">Handstand</Link> lines? Bias toward Hollow Body Holds, Dragon Flags, and rollouts. Chasing <Link to="/tutorials/oaflag" className="guide-external-link">OA Flag</Link> or unilateral balance? Include dedicated lateral/oblique work.
        </div>
        <div className="guide-text">
          <strong>Respect recovery:</strong> Hard core exercises like Dragon Flags and heavy compression lifts fatigue your abs and hip flexors just like any other muscle group. Give them a day of rest between hard sessions rather than hammering max-effort core every single day.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">conclusion</div>
        <div className="guide-text">
          A strong core is the quiet foundation behind almost every impressive calisthenics skill. Skip the endless high-rep crunch circuits, focus on hard, progressive tension across anti-extension, compression, lateral stability, and posterior-chain work, and plug 1-2 targeted core exercises into the end of your workouts based on your own goals and weaknesses. Stay consistent, keep your form crisp, and your whole skill tree will feel lighter and more connected. Happy training!
        </div>
      </div>
      <Footer />
    </>
  );
}
