import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function SettingRealisticGoals() {
  return (
    <>
      <Navbar />
      <div className="guide-hero">
        <div className="guide-hero--title">setting realistic goals</div>
        <div className="guide-hero--blurb">
          Welcome to the Setting Realistic Goals guide from WINGS. Learn how to set short term and long term goals for calisthenics, track your progress, and adjust your training based on your own skill level.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">how long it takes to learn a skill</div>
        <div className="guide-text">
          One of the most common mistakes beginners make when starting calisthenics is basing how long it’ll take them to learn a skill off of how long it took someone else to learn it.
        </div>
        <div className="guide-text">
          For example, someone who’s been doing <Link to="/tutorials/weightedpullups" className="guide-external-link">Weighted Pull-ups</Link> for 2 years before training for the <Link to="/tutorials/muscleup" className="guide-external-link">Muscle-up</Link> might get their first Muscle-up within a few weeks. Someone else starting off with <Link to="/tutorials/assistpullup" className="guide-external-link">Assisted Pull-ups</Link> could spend those same few weeks just working toward their first <Link to="/tutorials/pullup" className="guide-external-link">Pull-up</Link>. Both of them have technically been training for the Muscle-up for the same amount of time, but their starting points are completely different.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">what affects your progress</div>
        <div className="guide-text">
          The time to learn listed on each skill tutorial is a rough estimate. There are a lot of factors that go into how long it’ll actually take you to learn a skill.
        </div>
        <div className="guide-text">
          <strong>Previous Training Experience:</strong> Having a strong foundation in basic pushing and pulling exercises will make learning a lot of the intermediate skills significantly easier.
        </div>
        <div className="guide-text">
          <strong>Height & Body Proportions:</strong> Having longer legs in relation to your torso generally increases the difficulty of horizontal skills such as the <Link to="/tutorials/fullfl" className="guide-external-link">Full Front Lever</Link> and <Link to="/tutorials/fullpl" className="guide-external-link">Full Planche</Link>.
        </div>
        <div className="guide-text">
          <strong>Training Specificity:</strong> Being able to do 50 <Link to="/tutorials/pushup" className="guide-external-link">Push-ups</Link> in a row doesn’t necessarily mean you’ll be able to hold a <Link to="/tutorials/tuckpl" className="guide-external-link">Tuck Planche</Link>. Straight arm skills require a lot of specific straight arm strength and conditioning.
        </div>
        <div className="guide-text">
          <strong>Consistency & Recovery:</strong> Training a skill consistently for a few months while getting enough rest between workouts will generally give you much better results than maxing out every day for 2 weeks and taking a month off.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">setting short term and long term goals</div>
        <div className="guide-text">
          Having a long term goal gives you something to work toward, but breaking that goal down into smaller progressions makes it a lot easier to figure out what to actually train. For example, someone working toward a 10 second Full Front Lever could break their goal down like this.
        </div>
        <div className="guide-text">
          <strong>Long Term Goal:</strong> Hold a Full Front Lever with straight arms, hips level, and legs completely straight for 10 seconds.
        </div>
        <div className="guide-text">
          <strong>Current Skill Level:</strong> Hold a <Link to="/tutorials/tuckfl" className="guide-external-link">Tuck Front Lever</Link> with proper form for 5 seconds.
        </div>
        <div className="guide-text">
          <strong>Short Term Goal:</strong> Increase the Tuck Front Lever hold from 5 seconds to 10 seconds without letting the hips drop or bending the arms.
        </div>
        <div className="guide-text">
          <strong>Training Goal:</strong> Train the Tuck Front Lever at the beginning of both pull workouts each week after warming up, and record the hold time for each set.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">tracking your progress</div>
        <div className="guide-text">
          Getting a new skill is usually the most exciting part of training calisthenics. However, there can be months in between learning one progression and moving on to the next, especially as you get further down the skill tree.
        </div>
        <div className="guide-text">
          Just like we explain in <Link to="/training/progoverload" className="guide-external-link">Progressive Overload</Link>, there are multiple ways to progress within the exact same exercise.
        </div>
        <div className="guide-text">
          <strong>For dynamic exercises:</strong> Going from 5 Assisted Pull-ups with a thick resistance band to 5 Assisted Pull-ups with a lighter band is still progress, even if you haven’t gotten your first unassisted Pull-up yet.
        </div>
        <div className="guide-text">
          <strong>For isometric holds:</strong> Going from 3 sets of 8, 4, and 3 seconds on a Tuck Planche to 3 sets of 8, 7, and 6 seconds increases your total hold time from 15 to 21 seconds, even though your longest hold is still 8 seconds.
        </div>
        <div className="guide-text">
          <strong>For balance skills:</strong> Being able to consistently balance a <Link to="/tutorials/handstand" className="guide-external-link">Handstand</Link> for 5 seconds on 7 out of 10 attempts is a huge improvement from only being able to balance for 5 seconds once every 10 attempts.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">applying this to your own training</div>
        <div className="guide-text">
          It’s extremely common to want to learn the Planche, Front Lever, Muscle-up, and Handstand all at the same time. The issue with trying to prioritize every single skill in one workout is that by the time you get to your last few exercises, you’re already fatigued from everything you’ve done beforehand.
        </div>
        <div className="guide-text">
          Here are some simple ways to structure your workouts around your own goals.
        </div>
        <div className="guide-text">
          <strong>Prioritize your main skill:</strong> If your main pushing goal is the <Link to="/tutorials/hspu" className="guide-external-link">Handstand Push-up</Link>, train your Handstand Push-up progression before fatiguing your shoulders and triceps with <Link to="/tutorials/dip" className="guide-external-link">Dips</Link> and Push-ups.
        </div>
        <div className="guide-text">
          <strong>Choose an appropriate progression:</strong> If you can barely hold an <Link to="/tutorials/advtuckfl" className="guide-external-link">Advanced Tuck Front Lever</Link> for a second before your hips drop, spend more time building up your Tuck Front Lever or use a resistance band to assist the harder progression.
        </div>
        <div className="guide-text">
          <strong>Keep your form consistent:</strong> Film your sets from the same angle every once in a while. Adding 3 seconds to a Front Lever hold by bending your elbows and letting your hips sag makes it extremely difficult to tell how much stronger you’ve actually gotten.
        </div>
        <div className="guide-text">
          <strong>Adjust your goals as you progress:</strong> Once you can consistently hold a Handstand but struggle to kick up into it, spending more time practicing your entries will be a lot more useful than continuously trying to beat your longest hold.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">conclusion</div>
        <div className="guide-text">
          Pick a skill you want to learn, find a progression you can currently perform with proper form, and set a short term goal for that progression. Increasing your reps, holding a position for a few seconds longer, and cleaning up your form all add up over time. Stay consistent and enjoy the process of working your way through the skill tree. Happy training!
        </div>
      </div>
      <Footer />
    </>
  );
}
