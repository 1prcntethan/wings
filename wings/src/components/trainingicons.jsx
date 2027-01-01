const paths = {
  workouts: "M5 3v4M19 3v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M9 15l2 2 4-4",
  time: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
  sets: "M2 8h3v8H2zM5 5h3v14H5zM16 5h3v14h-3zM19 8h3v8h-3zM8 12h8",
  members: "M15 20v-2a6 6 0 0 0-12 0v2M12.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3 3 0 0 1 0 6M17 13q4 1 4 6",
  streak: "M12 2q2 4 1 7l3-3q4 4 4 8a8 8 0 1 1-16 0q0-4 4-8l1 4z",
  activity: "M2 12h5l3-8 4 16 3-8h5",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  video: "M3 5h18v14H3zM10 9l5 3-5 3z",
  terms: "M3 19 9 5l6 14M5 15h8M21 19v-7a3 3 0 1 0 0 5",
  help: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 5 2.2q-2 1-2 2.8M12 17v.1",
  play: "M6 4v16l13-8z",
};

export function TrainingIcon({ name }) {
  return (
    <svg className="training-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
