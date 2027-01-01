import { cloneElement } from "react";
import "../components/herosvg.css";
import { loadKeyed } from "./drawings/load.js";
import { heroKeys } from "./drawings/manifest.js";

// These standalone figures omit the badges used by the chart and tree.
const artwork = import.meta.glob("./hero-art/*.svg", {
  eager: true,
  query: "?url&no-inline",
  import: "default",
});

// The original drawings have different amounts of whitespace, and some
// extend beyond their viewBox. Fit the actual figure before the first paint.
function fitFigure(container) {
  const svg = container?.querySelector("svg");
  if (!svg) return;
  const { x, y, width, height } = svg.getBBox();
  if (!width || !height) return;
  const pad = Math.max(width, height) * 0.025;
  svg.setAttribute("viewBox", [x - pad, y - pad, width + 2 * pad, height + 2 * pad].join(" "));
}

export async function loadHero(name) {
  const src = artwork[`./hero-art/${name}.svg`];
  if (src) {
    return (
      <div className="hero-svg-container">
        <img className="hero-svg" src={src} alt="" />
      </div>
    );
  }
  const drawing = await loadKeyed(heroKeys, name);
  return drawing && cloneElement(drawing, { ref: fitFigure });
}
