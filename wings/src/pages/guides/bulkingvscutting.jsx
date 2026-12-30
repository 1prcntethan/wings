import Footer from "../../components/footer";
import LineDivider from "../../components/line-divider";
import Navbar from "../../components/navbar";
import "./trainingguide.css";
import { Link } from "react-router-dom";

export function BulkingVsCutting() {
  return (
    <>
      <Navbar />
      <div className="guide-hero">
        <div className="guide-hero--title">bulking vs cutting</div>
        <div className="guide-hero--blurb">
          Welcome to the Bulking vs Cutting guide from WINGS. Learn the differences between bulking, cutting, and maintaining your weight, and how each one affects your progress in calisthenics.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">how bodyweight affects calisthenics</div>
        <div className="guide-text">
          One of the biggest differences between calisthenics and weight training is that in calisthenics, the amount of weight you’re lifting changes as your own bodyweight changes.
        </div>
        <div className="guide-text">
          For example, if you weigh 70kg and can do 10 <Link to="/tutorials/pullup" className="guide-external-link">Pull-ups</Link>, then gain 3kg over the next few months and can still do 10 Pull-ups with the exact same form, you’ve actually gotten stronger. You’re now pulling an extra 3kg on every single rep. This is especially important to keep in mind when training for skills such as the <Link to="/tutorials/fullfl" className="guide-external-link">Full Front Lever</Link> and <Link to="/tutorials/fullpl" className="guide-external-link">Full Planche</Link>, where even a small change in bodyweight can make a noticeable difference in your hold times.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">bulking, cutting, and maintenance</div>
        <div className="guide-text">
          Just like we explain in the <Link to="/training/generalnutrition" className="guide-external-link">General Nutrition Guide</Link>, the amount of calories you eat in comparison to the amount of calories you burn will largely determine whether you gain, lose, or maintain your weight over time.
        </div>
        <div className="guide-text">
          <strong>Bulking:</strong> Eating in a caloric surplus (consuming more calories than you burn) with the main goal of building muscle and strength.
        </div>
        <div className="guide-text">
          <strong>Cutting:</strong> Eating in a caloric deficit (consuming less calories than you burn) with the main goal of losing fat while maintaining as much muscle and strength as possible.
        </div>
        <div className="guide-text">
          <strong>Maintenance:</strong> Eating roughly the same amount of calories as you burn, keeping your average bodyweight relatively the same over time.
        </div>
        <div className="guide-text">
          <strong>Body Recomposition:</strong> Building muscle and losing fat at the same time. This is especially common in beginners and people getting back into training after a long break.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">bulking for calisthenics</div>
        <div className="guide-text">
          A common misconception in calisthenics is that gaining weight will automatically make you worse at bodyweight exercises. Although gaining weight does increase the difficulty of these exercises, building muscle in your chest, shoulders, triceps, and back can also drastically increase the amount of weight you’re able to push and pull.
        </div>
        <div className="guide-text">
          <strong>Keep the surplus small:</strong> If you’re an adult looking to put on muscle, start by slightly increasing your portions or adding an extra snack throughout the day (Greek yogurt with oats and fruit, a peanut butter sandwich, etc.).
        </div>
        <div className="guide-text">
          <strong>Apply progressive overload:</strong> If you can already do 15+ clean <Link to="/tutorials/pushup" className="guide-external-link">Push-ups</Link> per set, progressing to a harder push-up variation will give your muscles a greater stimulus to grow than continuously doing the same easy sets.
        </div>
        <div className="guide-text">
          <strong>Eat enough protein:</strong> Around 1.6g of protein per kg of bodyweight per day is a good general target for healthy adults strength training. For someone who weighs 70kg, this would be around 112g of protein per day.
        </div>
        <div className="guide-text">
          <strong>Track your strength along with your weight:</strong> Increasing your <Link to="/tutorials/weightedpullups" className="guide-external-link">Weighted Pull-ups</Link> from 10kg to 15kg for the same amount of reps while also gaining 2kg of bodyweight means you’re pulling 7kg more in total.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">cutting for calisthenics</div>
        <div className="guide-text">
          Since a large portion of calisthenics relies on relative strength (how strong you are in comparison to your bodyweight), losing fat while maintaining your strength can make certain exercises easier. However, losing weight too quickly can also decrease your strength, energy levels, and ability to recover between workouts.
        </div>
        <div className="guide-text">
          If you’re an adult looking to lose fat, make small adjustments to the amount you eat while continuing to train consistently.
        </div>
        <div className="guide-text">
          <strong>Maintain the difficulty of your exercises:</strong> If you’re currently doing Weighted Pull-ups and <Link to="/tutorials/dip" className="guide-external-link">Dips</Link>, you don’t need to replace all of your strength training with high rep circuits just because you’re cutting.
        </div>
        <div className="guide-text">
          <strong>Eat enough carbohydrates:</strong> Exercises like <Link to="/tutorials/muscleup" className="guide-external-link">Muscle-ups</Link>, <Link to="/tutorials/hspu" className="guide-external-link">Handstand Push-ups</Link>, and heavy weighted calisthenics require a lot of energy. Completely cutting out carbohydrates can make it much harder to get through your workouts.
        </div>
        <div className="guide-text">
          <strong>Pay attention to recovery:</strong> Constant fatigue, a consistent decrease in strength, recurring injuries, or changes in your menstrual cycle can be signs that you’re not eating enough. Stop the deficit and speak to a healthcare professional or sports dietitian if you’re experiencing these symptoms.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">choosing what to focus on</div>
        <div className="guide-text">
          For most beginners, focusing on getting stronger at the basic exercises, eating enough food, and getting enough sleep will already make a huge difference in both strength and muscle growth.
        </div>
        <div className="guide-text">
          Here are some general guidelines based on your own goals and experience level.
        </div>
        <div className="guide-text">
          <strong>Building muscle:</strong> If you’re an adult training consistently and struggling to put on size, a small caloric surplus can help you gain muscle over time.
        </div>
        <div className="guide-text">
          <strong>Learning skills:</strong> If you’re currently progressing through the skill tree and recovering well between workouts, there’s no need to constantly alternate between bulking and cutting.
        </div>
        <div className="guide-text">
          <strong>Breaking through plateaus:</strong> If your hips are sagging on a Front Lever, working on a slightly easier progression with proper form will usually be a lot more beneficial than immediately trying to lose weight.
        </div>
        <div className="guide-text">
          <strong>Training while still growing:</strong> Focus on eating regular meals and getting enough food to support both your growth and your training. Avoid intentional bulking and cutting cycles while you’re still growing.
        </div>
      </div>

      <LineDivider />
      <div className="guide-container">
        <div className="guide-heading">conclusion</div>
        <div className="guide-text">
          You don’t need to bulk and cut to get good at calisthenics. Focus on progressively overloading your exercises, eating enough to recover from your workouts, and tracking your progress over time. Remember that doing the same amount of Pull-ups at a heavier bodyweight is still progress. Happy training!
        </div>
      </div>
      <Footer />
    </>
  );
}
