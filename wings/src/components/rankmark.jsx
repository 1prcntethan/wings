const RANK_ART = {
  bronze: { src: "bronze.svg", alt: "bronze rank" },
  silver: { src: "silver.svg", alt: "silver rank" },
  gold: { src: "gold.svg", alt: "gold rank" },
  platinum: { src: "platinum.svg", alt: "platinum rank" },
  diamond: { src: "diamond.svg", alt: "diamond rank" },
  ascendant: { src: "ascended.svg", alt: "ascendant rank" },
  ethereal: { src: "ethereal.svg", alt: "ethereal rank" },
};

export function RankMark({ name, size = "row" }) {
  const art = RANK_ART[name];
  if (!art) return null;
  return (
    <img
      className={`rank-mark rank-mark--${size}`}
      src={art.src}
      alt={art.alt}
      title={art.alt}
    />
  );
}
