import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function CreatorNote() {
  return (
    <>
      <Navbar />
      <article className="creator-note">
        <h1 className="guide-hero--title">note from the creator</h1>

        <p className="guide-text">
          Hi, creator of WINGS here. First off, I'm super grateful for the
          chance to have an impact on calisthenics athletes and their
          journeys. As you may have read on the{" "}
          <Link to="/about" className="guide-external-link">
            About
          </Link>{" "}
          page, this site is based on my own knowledge and learnings, and I
          made it to make calisthenics a bit easier to understand.
        </p>

        <p className="guide-text">
          In the 1.5 years I've spent building and promoting WINGS, I've noticed
          others making similar sites, guides, and apps. I'm not trying to
          compete with them, but I do think it's worth talking about what these
          resources really are.
        </p>

        <p className="guide-text">
          First, no app or guide will make you better at calisthenics on its
          own. You can read every planche guide in the world, but to actually
          improve your planche, you have to work out and do the reps.
          Don't mistake the knowledge you gain from WINGS, or any similar
          resource, for progress toward your dream skill.
          Real reps and real workouts are the only path to learning these
          skills.
        </p>

        <p className="guide-text">
          Second, keep in mind that a lot of these apps are made by people like
          me: intermediates who got into calisthenics and thought, "let's make
          an app." With AI, you don't even need to know software or computer
          science to build one anymore. If you couldn't tell, I'm a computer
          science student, and WINGS started as one of my projects.
        </p>

        <p className="guide-text">
          The point is, I'm not a competitive athlete. On the WINGS scale, I'm
          around gold to platinum, and a lot of you committed athletes are
          probably better than me. The fact that I'm not objectively that good
          at calisthenics is the main reason I held off on finishing WINGS and
          its more advanced skills. So please keep that in mind as WINGS is
          completed.
          I haven't personally verified the advanced content through my own
          training.
          It's based on researching top calisthenics athletes and their advice.
        </p>

        <p className="guide-text">
          I'd also caution you about calisthenics apps that are essentially
          intermediates like me using AI to speed up both development and
          content creation. Take what you read with a grain of salt, including
          what's here.
        </p>

        <LineDivider />

        <p className="guide-text">
          That brings me to the philosophy behind WINGS. WINGS is an honest
          guide, and as a beginner or intermediate, I'd use it myself. A lot of
          its design choices are intentional.
        </p>

        <p className="guide-text">
          There are no prescribed workout plans. That's on purpose.
          Only you can make the best plan for yourself, and
          blindly following someone else's plan is honestly a waste of your
          time. Everyone is different. I believe in real progress, not in
          claiming my app has a built-in plan that will magically get you a full
          planche.
        </p>

        <p className="guide-text">
          WINGS also covers the core skills, not every progression in between. I
          considered adding those, but decided against it. If you focus on every
          little detail and measure each micro-progression, you'll lose sight of
          your original goal. Adding them would also overcomplicate the site,
          and calisthenics isn't meant to be overwhelming.
        </p>

        <p className="guide-text">
          Now for the secret to actually getting better at calisthenics. It's
          simple:
          train with intention, train honestly, and track your progress.

        </p>

        <p className="guide-text">
          Train with intention. For every session, know what
          your goal is and which muscles you want to focus on. Maybe that focus
          is activation, breathing technique, or just staying locked in.
        </p>

        <p className="guide-text">
          Train honestly. Be honest with yourself. Did you
          cheat reps? Did you push yourself as far as you think you did? Did you
          rest too long or too short?
        </p>

        <p className="guide-text">
          Track your progress. Seeing your progress, being able
          to measure it, and knowing you're better than before is, in my
          opinion, the core joy of calisthenics. Tracking is also the only way
          to make sure you aren't lying to yourself.
        </p>

        <LineDivider />

        <p className="guide-text">
          So yeah, that's it. After this update, WINGS will be "complete." I'll
          still do occasional updates and bug fixes, and if there's overwhelming
          demand for something, I'll add it.
        </p>

        <p className="guide-text">
          Thank you all for the past couple of years. I hope you've been able to
          grow as athletes. As for me, I'm in university now and heading into a
          software engineering internship in big tech, and WINGS played a huge
          role in that. If I ever reach an elite level in calisthenics, I'll be
          sure to make an account and maybe do some coaching.
        </p>

        <p className="guide-text">
          That's all for now. I hope you've enjoyed WINGS.
        </p>
      </article>

      <Footer />
    </>
  );
}
