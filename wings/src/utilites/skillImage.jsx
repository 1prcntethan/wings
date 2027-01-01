import { loadKeyed } from "./drawings/load.js";
import { imageKeys } from "./drawings/manifest.js";
import { fileSkillIcons } from "./skillfileicons.jsx";

export function loadSkillImage(name) {
  if (imageKeys[name]) return loadKeyed(imageKeys, name);

  const slug = name?.toLowerCase().replaceAll(" ", "-");
  if (!fileSkillIcons.includes(slug)) return null;
  // The progress window nests this drawing inside another SVG.
  return (
    <svg viewBox="0 0 1140 1140">
      <image href={`skills/${slug}.svg`} width="1140" height="1140" />
    </svg>
  );
}
