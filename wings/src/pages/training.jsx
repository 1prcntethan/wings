import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/footer";
import Navbar from "../components/navbar";
import "./training.css";

const SECTIONS = [
  {
    id: "beginners",
    title: "for beginners",
    guides: [
      { title: "Beginner Guide", to: "/training/beginnerguide", featured: true },
    ],
  },
  {
    id: "fundamentals",
    title: "calisthenics fundamentals",
    guides: [
      { title: "Progressive Overload in Calisthenics", to: "/training/progoverload" },
      { title: "Gym vs Calisthenics", to: "/training/gymvscalisthenics", badge: "NEW" },
      { title: "Full Body vs Split Training", to: "/training/fullbodyvssplit", badge: "NEW" },
      { title: "Rest & Recovery", to: "/training/restandrecovery", badge: "NEW" },
      { title: "Conditioning & Activation", to: "/training/conditioningactivation" },
    ],
  },
  {
    id: "paths",
    title: "skill paths",
    layout: "grid",
    guides: [
      { title: "Push Roadmap", to: "/training/pushrmp" },
      { title: "Pull Roadmap", to: "/training/pullrmp" },
      { title: "Legs Roadmap", to: "/training/legsrmp" },
    ],
  },
  {
    id: "training-101",
    title: "training 101",
    guides: [
      { title: "Structuring a Calisthenics Workout (Beginner)", to: "/training/beginnerworkout" },
      { title: "Structuring a Calisthenics Workout (Intermediate)", to: "/training/intermediateworkout" },
      { title: "Strengthening your Core", to: "/training/corestrengthening" },
      { title: "Training Legs", to: "/training/traininglegs" },
    ],
  },
  {
    id: "skill-guides",
    title: "skill guides",
    guides: [
      { title: "Handstand Guide", to: "/training/handstandguide" },
      { title: "Planche Guide", to: "/training/plancheguide" },
      { title: "Front Lever Guide", to: "/training/frontleverguide" },
    ],
  },
  {
    id: "nutrition",
    title: "nutrition",
    guides: [
      { title: "General Nutrition Guide", to: "/training/generalnutrition", badge: "NEW" },
      { title: "Bulking vs Cutting Guide", to: "/training/bulkingvscutting" },
    ],
  },
  {
    id: "misc",
    title: "misc. guides",
    guides: [
      { title: "Breaking Through Plateaus", to: "/training/breakingplateaus" },
      { title: "Setting Realistic Goals", to: "/training/settingrealisticgoals" },
      { title: "Note from the Creator", to: "/training/creatornote" },
    ],
  },
  {
    id: "docs",
    title: "google docs version",
    guides: [
      {
        title: "Access Google Docs Version",
        to: "https://docs.google.com/document/d/1keXgZXvrRFLEFaAw4keN0_vhmzMaIJ27uA-OcP2Q59A/edit?usp=sharing",
        external: true,
      },
    ],
  },
];

function matchesGuide(guide, needle) {
  const haystack = `${guide.title} ${guide.badge || ""}`.toLowerCase();
  return haystack.includes(needle);
}

function TrainingRow({ guide }) {
  const meta = (
    <>
      <span className="training-row-title">{guide.title}</span>
      <span className="training-row-meta">
        {guide.badge ? <span className="training-badge">{guide.badge}</span> : null}
        <span className="training-read">{guide.external ? "open" : "read"}</span>
      </span>
    </>
  );

  if (guide.external) {
    return (
      <li>
        <a
          href={guide.to}
          className="training-row"
          target="_blank"
          rel="noopener noreferrer"
        >
          {meta}
        </a>
      </li>
    );
  }

  return (
    <li>
      <Link to={guide.to} className={`training-row${guide.featured ? " training-row--featured" : ""}`}>
        {meta}
      </Link>
    </li>
  );
}

function TrainingTile({ guide }) {
  return (
    <Link to={guide.to} className="training-tile">
      <span className="training-tile-title">{guide.title}</span>
      <span className="training-read">read</span>
    </Link>
  );
}

export function Training() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const sections = useMemo(() => {
    if (!needle) return SECTIONS;
    return SECTIONS.map((section) => ({
      ...section,
      guides: section.guides.filter((guide) => matchesGuide(guide, needle)),
    })).filter((section) => section.guides.length > 0);
  }, [needle]);

  return (
    <>
      <Navbar />
      <main className="training-page" data-screen="training" data-ready="ready">
        <p className="training-kicker">learn</p>
        <h1 className="training-title">training</h1>
        <label className="training-search">
          <span className="training-search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4.2-4.2" />
            </svg>
          </span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search training guides"
          />
        </label>

        {sections.length === 0 && (
          <p className="training-empty">No guides match that search.</p>
        )}

        {sections.map((section) => (
          <section key={section.id} className="training-section" aria-labelledby={`training-${section.id}`}>
            <h2 className="training-section-title" id={`training-${section.id}`}>
              {section.title}
            </h2>
            {section.layout === "grid" ? (
              <div className="training-card training-card--grid">
                {section.guides.map((guide) => (
                  <TrainingTile key={guide.to + guide.title} guide={guide} />
                ))}
              </div>
            ) : (
              <div className="training-card">
                <ul className="training-list">
                  {section.guides.map((guide) => (
                    <TrainingRow key={guide.to + guide.title} guide={guide} />
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}

        <p className="training-foot">
          <Link to="/learn">back to learn hub</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}