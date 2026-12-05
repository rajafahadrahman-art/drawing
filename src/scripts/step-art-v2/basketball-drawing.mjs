// Drawinging.com Illustration System v2 — BASKETBALL master artwork.
// ONE master illustration, divided into 7 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// The ball: one big friendly circle, centre ~(600,600), r ~330, slight wobble.
const BALL_D =
  'M600 268 C700 266 790 300 850 360 C912 422 932 500 930 600 C928 700 900 790 838 852 C776 912 692 932 596 930 C500 928 414 906 356 846 C298 786 270 700 272 598 C274 498 300 408 362 350 C424 292 506 270 600 268 Z';
// Vertical seam: down the middle, bowing gently to the right.
const VSEAM_D = 'M600 272 C638 420 640 660 598 926';
// Horizontal seam: across the middle, bowing gently downward.
const HSEAM_D = 'M278 594 C440 642 720 644 924 592';
// Side seam arcs: mirror pair, bowing out toward the edges of the ball.
const LARC_D = 'M455 304 C352 448 352 752 455 896';
const RARC_D = 'M745 304 C848 448 848 752 745 896';
// Shine: two short curved strokes, upper area of the ball.
const SHINE_D = [
  'M452 372 C438 404 436 440 446 472',
  'M504 354 C493 382 491 412 499 440',
];
// Pebble texture: small dots sprinkled inside the panels, clear of every seam.
const DOTS = [
  [690, 400], [790, 500], [700, 760], [500, 780], [335, 695],
  [330, 470], [880, 620], [660, 320], [470, 560], [768, 428],
];
const dots = (fill, opacity = '') =>
  DOTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${fill}" ${opacity}/>`).join('');

// ---- The 7 layers. layers[i] is what step i+1 ADDS. ----
export const LAYERS = [
  // 1 — the big round ball outline
  (c) => S(BALL_D, c),
  // 2 — vertical seam curve down the middle
  (c) => S(VSEAM_D, c),
  // 3 — horizontal seam curve across the middle
  (c) => S(HSEAM_D, c),
  // 4 — left side seam curve
  (c) => S(LARC_D, c),
  // 5 — right side seam curve
  (c) => S(RARC_D, c),
  // 6 — shine curves
  (c) => SHINE_D.map((d) => S(d, c)).join(''),
  // 7 — pebble dots
  (c) => dots(c),
];

// Inner SVG for step k (1..7): layers before k in navy, layer k in coral.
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
export function colorInner() {
  return [
    `<defs>
<radialGradient id="ballGrad" cx="38%" cy="30%" r="85%">
<stop offset="0%" stop-color="#FFB25E"/>
<stop offset="55%" stop-color="#F5821F"/>
<stop offset="100%" stop-color="#DE6A0A"/>
</radialGradient>
<clipPath id="ballClip"><path d="${BALL_D}"/></clipPath>
</defs>`,
    // orange ball body
    `<path d="${BALL_D}" fill="url(#ballGrad)"/>`,
    // soft shading + gloss, clipped inside the ball
    `<g clip-path="url(#ballClip)">
<path d="M330 742 C400 856 492 916 602 918 C714 920 822 862 884 748 C838 838 736 884 606 884 C474 884 382 834 330 742 Z" fill="#C85F06" opacity="0.35"/>
<path d="M408 330 C440 306 486 300 512 318 C530 331 524 356 496 372 C462 391 420 386 404 364 C394 350 396 340 408 330 Z" fill="#FFFFFF" opacity="0.3"/>
</g>`,
    // pebble dots, subtle on the coloured ball
    dots('#C85F06', 'opacity="0.5"'),
    // seams + outline in navy on top
    S(BALL_D, NAVY) + S(VSEAM_D, NAVY) + S(HSEAM_D, NAVY) + S(LARC_D, NAVY) + S(RARC_D, NAVY),
    // glossy shine strokes in white
    SHINE_D.map((d) => S(d, '#FFFFFF', 'opacity="0.9"')).join(''),
  ].join('\n');
}

export function pageWrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
${inner}
</svg>`;
}
