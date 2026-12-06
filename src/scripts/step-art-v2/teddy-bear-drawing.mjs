// Drawinging.com Illustration System v2 — TEDDY BEAR master artwork.
// ONE master illustration, divided into 9 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
// Subject: classic teddy bear sitting front-facing — big round head, round
// ears, oval snout with stitched nose and smile, plump body, cream belly
// patch, arms at the sides, splayed feet with paw pads and toe beans.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// Ellipse as a 4-cubic path (slightly soft, matches the hand-drawn look).
const ellipseD = (cx, cy, rx, ry) => {
  const k = 0.5523;
  const dx = rx * k, dy = ry * k;
  return `M${cx - rx} ${cy} C${cx - rx} ${cy - dy} ${cx - dx} ${cy - ry} ${cx} ${cy - ry} ` +
    `C${cx + dx} ${cy - ry} ${cx + rx} ${cy - dy} ${cx + rx} ${cy} ` +
    `C${cx + rx} ${cy + dy} ${cx + dx} ${cy + ry} ${cx} ${cy + ry} ` +
    `C${cx - dx} ${cy + ry} ${cx - rx} ${cy + dy} ${cx - rx} ${cy} Z`;
};

// ---- Shared path constants (single source of truth for outline + colour) ----
// Head: big round circle-ish outline, centre (600,410), r ~189.
const HEAD_D =
  'M600 222 C706 220 788 304 790 408 C792 510 710 596 602 598 C496 600 412 514 410 410 C408 308 494 224 600 222 Z';
// Snout: wide oval below the eyes.
const SNOUT_D = ellipseD(600, 484, 100, 64);
// Nose: plump oval at the top of the snout.
const NOSE_D = ellipseD(600, 464, 48, 27);
// Ears: round ears on the top corners of the head.
const EAR_L_D =
  'M440 189 C476 189 503 216 503 252 C503 288 476 315 440 315 C404 315 377 288 377 252 C377 216 404 189 440 189 Z';
const EAR_R_D =
  'M760 189 C796 189 823 216 823 252 C823 288 796 315 760 315 C724 315 697 288 697 252 C697 216 724 189 760 189 Z';
const INNER_EAR_L_D = ellipseD(440, 255, 28, 28);
const INNER_EAR_R_D = ellipseD(760, 255, 28, 28);
// Body: plump sitting body, sides starting on the head's lower edge.
const BODY_D =
  'M477 555 C420 610 392 680 390 770 C388 890 480 992 600 996 C720 992 812 890 810 770 C808 680 780 610 723 555';
// Belly patch: tall cream oval in the middle of the body.
const BELLY_D = ellipseD(600, 805, 122, 148);
// Arms: plump teardrops angled at the sides, paws ending above the feet
// (body edge crosses the inner part — cow-ear overlap rule).
const ARM_L_D =
  'M448 628 C408 600 356 622 336 678 C318 728 336 786 378 800 C414 812 444 776 452 720 C457 682 458 648 448 628 Z';
const ARM_R_D =
  'M752 628 C792 600 844 622 864 678 C882 728 864 786 822 800 C786 812 756 776 748 720 C743 682 742 648 752 628 Z';
// Feet: big ovals splayed at the bottom, in front of the body.
const FOOT_L_D = ellipseD(455, 970, 120, 66);
const FOOT_R_D = ellipseD(745, 970, 120, 66);
// Paw pads: one big oval pad per foot.
const PAD_L_D = ellipseD(455, 988, 64, 36);
const PAD_R_D = ellipseD(745, 988, 64, 36);
// Toe beans: three small ovals above each pad, clear of the foot outline.
const TOES_L = [ellipseD(388, 944, 15, 14), ellipseD(455, 930, 15, 14), ellipseD(522, 944, 15, 14)];
const TOES_R = [ellipseD(678, 944, 15, 14), ellipseD(745, 930, 15, 14), ellipseD(812, 944, 15, 14)];
// Belly stitch crosses (step 9 details).
const STITCH_Y = [700, 760, 820, 880];
const stitchX = (y) =>
  `M592 ${y - 8} L608 ${y + 8} M608 ${y - 8} L592 ${y + 8}`;

// Eyes: filled ovals (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="6.5" fill="${CREAM}"/>`;
}

// ---- The 9 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — eyes + eyebrows
  (c) =>
    eye(530, 392, 21, 27, c) +
    eye(670, 392, 21, 27, c) +
    S('M502 348 Q530 333 558 348', c) +
    S('M642 348 Q670 333 698 348', c),
  // 2 — snout + nose + stitched mouth
  (c) =>
    S(SNOUT_D, c) +
    S(NOSE_D, c) +
    S('M600 491 L600 514', c) +
    S('M600 514 Q574 536 548 524', c) +
    S('M600 514 Q626 536 652 524', c),
  // 3 — head outline
  (c) => S(HEAD_D, c),
  // 4 — round ears
  (c) => S(EAR_L_D, c) + S(EAR_R_D, c),
  // 5 — body outline
  (c) => S(BODY_D, c),
  // 6 — belly patch
  (c) => S(BELLY_D, c),
  // 7 — arms
  (c) => S(ARM_L_D, c) + S(ARM_R_D, c),
  // 8 — feet + paw pads + toe beans
  (c) =>
    S(FOOT_L_D, c) + S(FOOT_R_D, c) +
    S(PAD_L_D, c) + S(PAD_R_D, c) +
    TOES_L.map((d) => S(d, c)).join('') +
    TOES_R.map((d) => S(d, c)).join(''),
  // 9 — inner ears + belly stitch crosses
  (c) =>
    S(INNER_EAR_L_D, c) + S(INNER_EAR_R_D, c) +
    STITCH_Y.map((y) => S(stitchX(y), c)).join(''),
];

// Inner SVG for step k (1..9): layers before k in navy, layer k in coral.
export function stepInner(k) {
  const parts = [];
  for (let i = 0; i < k - 1; i++) parts.push(LAYERS[i](NAVY));
  parts.push(LAYERS[k - 1](CORAL));
  return parts.join('\n');
}

// Inner SVG for the final outline: every layer navy.
export function finalInner() {
  return LAYERS.map((l) => l(NAVY)).join('\n');
}

// ---- Fully coloured version of the same master ----
const FUR = '#C08552';       // warm honey brown
const CREAMY = '#F8E9CF';    // snout / belly / pads
const PINK = '#F6A9BC';      // inner ears
const DARK = '#4A3F35';      // nose
const BODY_FILL_D = BODY_D + ' Z'; // top chord hides inside the head fill

export function colorInner() {
  return [
    // ears + arms first (tucked behind head / body)
    `<path d="${EAR_L_D}" fill="${FUR}"/><path d="${EAR_R_D}" fill="${FUR}"/>`,
    `<path d="${ARM_L_D}" fill="${FUR}"/><path d="${ARM_R_D}" fill="${FUR}"/>`,
    // body, then head over its top chord
    `<path d="${BODY_FILL_D}" fill="${FUR}"/>`,
    `<path d="${HEAD_D}" fill="${FUR}"/>`,
    // feet in front of the body
    `<path d="${FOOT_L_D}" fill="${FUR}"/><path d="${FOOT_R_D}" fill="${FUR}"/>`,
    // cream belly + snout
    `<path d="${BELLY_D}" fill="${CREAMY}"/>`,
    `<path d="${SNOUT_D}" fill="${CREAMY}"/>`,
    // cream paw pads + toe beans
    `<path d="${PAD_L_D}" fill="${CREAMY}"/><path d="${PAD_R_D}" fill="${CREAMY}"/>`,
    TOES_L.map((d) => `<path d="${d}" fill="${CREAMY}"/>`).join('') +
      TOES_R.map((d) => `<path d="${d}" fill="${CREAMY}"/>`).join(''),
    // pink inner ears
    `<path d="${INNER_EAR_L_D}" fill="${PINK}"/><path d="${INNER_EAR_R_D}" fill="${PINK}"/>`,
    // dark stitched nose
    `<path d="${NOSE_D}" fill="${DARK}"/>`,
    // full navy outline of the master on top
    finalInner(),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
