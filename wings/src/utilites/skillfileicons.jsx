// Skill drawings that live in public/skills/<slug>.svg.
// Add the slug here after dropping the file in. Both icon maps pick it up,
// so the skill tree and the progression charts can keep calling .get(slug).
export const fileSkillIcons = [
  "assisted-oahs",
  "assisted-pistol-squat",
  "i-sit",
  "iron-cross",
  "human-flag",
  "manna",
  "victorian",
  "oa-flag",
  "pistol-squat",
  "v-sit",
];

export function fileSkillElement(name, elementId) {
  if (!fileSkillIcons.includes(name)) return null;
  return (
    <img
      id={elementId}
      src={`skills/${name}.svg`}
      alt={name.replaceAll("-", " ")}
    />
  );
}

export function registerFileSkillIcons(map, elementId) {
  for (const name of fileSkillIcons) {
    map.set(name, fileSkillElement(name, elementId));
  }
}
