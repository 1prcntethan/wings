import { cloneElement } from "react";
import "../components/herosvg.css";
import { loadKeyed } from "./drawings/load.js";
import { heroKeys } from "./drawings/manifest.js";
import { loadSvgIcon } from "./svg-icons.jsx";

export async function loadHero(name) {
  if (heroKeys[name]) return loadKeyed(heroKeys, name);

  // Some skills only have a chart drawing or a public SVG.
  const icon = await loadSvgIcon(name);
  if (!icon) return null;
  return (
    <div className="hero-svg-container">
      {cloneElement(icon, { id: undefined, className: "hero-svg" })}
    </div>
  );
}
