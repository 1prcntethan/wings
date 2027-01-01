export const skillRP = new Map([
  ["assisted-push-up", 2],
  ["push-up", 2],
  ["dip", 4],
  ["elbow-lever", 7],
  ["planche-lean", 7],
  ["pseudo-push-up", 7],
  ["tuck-planche", 12],
  ["tuck-planche-pu", 12],
  ["adv-tuck-planche", 12],
  ["adv-tuck-planche-pu", 12],
  ["90-degree-hold", 12],
  ["back-lever", 20],
  ["super-adv-tuck-pl", 20],
  ["straddle-planche", 20],
  ["straddle-planche-pu", 20],
  ["half-lay-planche", 20],
  ["full-planche", 35],
  ["full-planche-pu", 66],
  ["one-arm-planche", 66],
  ["maltese", 66],

  //HORIZONTAL PUSH SKILLS ^^^

  ["pike-push-up", 7],
  ["crow-pose", 7],
  ["assisted-handstand", 7],
  ["handstand", 7],
  ["elevated-pike-pu", 12],
  ["bent-arm-press-to-hs", 12],
  ["straight-arm-press-to-hs", 12],
  ["bent-arm-stand", 12],
  ["assisted-hspu", 12],
  ["hspu", 12],
  ["deep-hspu", 20],
  ["90-degree-pu", 20],
  ["assisted-oahs", 20],
  ["oahs", 20],
  ["oa-flag", 20],


  // VERTICAL PUSH SKILLS ^^^

  ["assisted-inverted-row", 2],
  ["inverted-row", 2],
  ["tuck-fl", 7],
  ["tuck-fl-row", 7],
  ["pike-fl", 7],
  ["pike-fl-row", 7],
  ["adv-tuck-fl", 12],
  ["super-adv-tuck-fl", 20],
  ["adv-tuck-fl-row", 20],
  ["straddle-fl", 20],
  ["straddle-fl-row", 20],
  ["half-lay-fl", 20],
  ["full-front-lever", 20],
  ["full-fl-row", 20],
  ["front-lever-touch", 35],
  // HORIZONTAL PULL SKILLS^^^

  ["deadhang", 2],
  ["active-hang", 2],
  ["assisted-pull-up", 4],
  ["pull-up", 4],
  ["scapula pull-up", 4],
  ["chest pull-up", 7],
  ["waist pull-up", 12],
  ["muscle-up", 12],
  ["archer-pull-up", 12],
  ["clean-muscle-up", 20],
  ["assisted-oac", 20],
  ["assisted-oap", 20],
  ["oac-oap", 20],
  ["weighted-pull-ups", 12],
  ["iron-cross", 66],


  //VERTICAL PULL SKILLS ^^

  ["bodyweight-squat", 2],
  ["split-squat", 2],
  ["assisted-pistol-squat", 4],
  ["bulgarian-split-squat", 4],
  ["reverse-nordic-curl", 7],
  ["nordic-curl", 7],
  ["sissy-squat", 7],
  ["pistol-squat", 7],
  ["shrimp-squat", 12],
  ["dragon-pistol-squat", 12],

  //LEG SKILLS ^^^

  ["sit-up", 2],
  ["hollow-body-hold", 2], 
  ["l-sit-compression", 4],
  ["l-sit", 4],
  ["dragon-flag", 7],
  ["v-sit", 12],
  ["i-sit", 12],
  ["manna", 20],
  ["human-flag", 12],
  ["victorian", 35]

  // CORE/MISC SKILLS ^^^
]);

export const skillRPDenominator = [...skillRP.values()].reduce(
  (sum, points) => sum + points,
  0,
);
