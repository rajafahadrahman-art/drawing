// Lily Drawing — FINAL (2026-12-04)
// Layers map exactly to the written steps in lily-drawing.md (8 steps):
//   1 Draw the Centre Petal  2 Add the Side Petals   3 Draw the Back Petals
//   4 Add the Stamens        5 Sketch the Stem       6 Draw the Long Leaf
//   7 Clean the Guide Lines  8 Colour the Lily and Finish
// Step 1 follows the written text: one long flame-shaped petal in the upper
// centre, pointing upward — that is the draft's top petal shape. All six
// petal shapes are used exactly once across steps 1-3 (1 + 2 + 3).
// Petal centre stripes appear ONLY in colorArt (there is no vein step).
// Shapes are defined ONCE as constants and reused in layers AND colorArt,
// so the drawing never morphs between steps.
// Canvas 900x900, drawing area x 150..750, y 210..760. Centre of bloom ~ (450,440).

const CX = 450, CY = 440;

const guides = `<g stroke="#ddd2bd" stroke-width="2.5" stroke-dasharray="9 11" fill="none"><circle cx="${CX}" cy="410" r="100"/><circle cx="${CX}" cy="410" r="205"/><path d="M${CX} 185 V765 M225 410 H675"/></g>`;

// --- Petal shapes (all six, each used once across L1-L3) ---
// Centre petal (step 1): tall flame shape pointing up, tip at top.
const PETAL_BT = `M450 440 C406 352 406 268 450 212 C494 268 494 352 450 440 Z`;
// Side petals (step 2): front left + front right.
const PETAL_FL = `M450 440 C360 338 262 338 175 365 C262 412 360 442 450 440 Z`;
const PETAL_FR = `M450 440 C540 338 638 338 725 365 C638 412 540 442 450 440 Z`;
// Back petals (step 3): upper-left, upper-right, and centre-down, peeking
// through the gaps between the front three.
const PETAL_BL = `M450 440 C368 362 292 292 238 228 C332 240 422 332 450 440 Z`;
const PETAL_BR = `M450 440 C532 362 608 292 662 228 C568 240 478 332 450 440 Z`;
const PETAL_FC = `M450 440 C408 492 408 532 450 578 C492 532 492 492 450 440 Z`;

// --- Stamens + pistil (step 4): 6 filaments with anther tips + central pistil ---
const FILAMENTS = `<path d="M450 438 C425 400 405 375 382 358"/>
<path d="M450 438 C475 400 495 375 518 358"/>
<path d="M450 438 C415 425 375 425 342 432"/>
<path d="M450 438 C485 425 525 425 558 432"/>
<path d="M450 438 C438 395 430 360 412 322"/>
<path d="M450 438 C462 395 470 360 488 322"/>`;
const ANTHERS = `<ellipse cx="376" cy="354" rx="16" ry="7" transform="rotate(-38 376 354)"/>
<ellipse cx="524" cy="354" rx="16" ry="7" transform="rotate(38 524 354)"/>
<ellipse cx="334" cy="432" rx="16" ry="7" transform="rotate(-8 334 432)"/>
<ellipse cx="566" cy="432" rx="16" ry="7" transform="rotate(8 566 432)"/>
<ellipse cx="408" cy="315" rx="16" ry="7" transform="rotate(-62 408 315)"/>
<ellipse cx="492" cy="315" rx="16" ry="7" transform="rotate(62 492 315)"/>`;
const PISTIL = `<path d="M450 438 C450 400 452 365 450 332"/><ellipse cx="450" cy="322" rx="13" ry="9"/>`;

// --- Stem (step 5) ---
const STEM_L = `M441 462 C432 556 458 656 444 756`;
const STEM_R = `M461 462 C470 556 446 656 460 756`;
const STEM_PATH = `<path d="${STEM_L}"/><path d="${STEM_R}"/>`;
const STEM_FILLED = `M441 462 C432 556 458 656 444 756 L460 756 C446 656 470 556 461 462 Z`;

// --- Leaf (step 6): one long strap-like leaf to the right of the stem, with its centre vein ---
const LEAF = `M452 662 C542 618 642 606 724 638 C644 682 544 690 452 676 Z`;
const LEAF_VEIN = `<path d="M458 668 C544 640 632 632 712 642"/>`;

const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="${PETAL_BT}"/></g>`;
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="${PETAL_FL}"/><path d="${PETAL_FR}"/></g>`;
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="${PETAL_BL}"/><path d="${PETAL_BR}"/><path d="${PETAL_FC}"/></g>`;
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round">${FILAMENTS}${PISTIL}</g><g fill="${s}" stroke="none">${ANTHERS}</g>`;
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${STEM_PATH}</g>`;
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="${LEAF}"/>${LEAF_VEIN}</g>`;
const L7 = () => ``; // clean step — nothing new, guides disappear and all layers turn dark

const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<path d="${STEM_FILLED}" fill="#5da24a" stroke="#2b2620" stroke-width="4.5"/>
<path d="${LEAF}" fill="#6db35a" stroke="#2b2620" stroke-width="5"/>
<g fill="none" stroke="#2e7d32" stroke-width="3.5">${LEAF_VEIN}</g>
<g fill="#fbe3ee" stroke="#2b2620" stroke-width="5"><path d="${PETAL_BL}"/><path d="${PETAL_BR}"/><path d="${PETAL_FC}"/></g>
<g fill="#ffffff" stroke="#2b2620" stroke-width="5"><path d="${PETAL_BT}"/><path d="${PETAL_FL}"/><path d="${PETAL_FR}"/></g>
<g fill="none" stroke="#e88bb0" stroke-width="9" opacity="0.55">
<path d="M450 440 C380 372 290 356 196 366"/><path d="M450 440 C520 372 610 356 704 366"/>
<path d="M450 440 C450 486 450 522 450 562"/><path d="M450 440 C450 362 450 292 450 232"/>
<path d="M450 440 C382 368 322 302 262 244"/><path d="M450 440 C518 368 578 302 638 244"/></g>
<ellipse cx="${CX}" cy="${CY}" rx="30" ry="24" fill="#fdf0b8" stroke="#2b2620" stroke-width="4"/>
<g fill="none" stroke="#7a9a4d" stroke-width="4.5">${FILAMENTS}</g>
<g fill="#e67e22" stroke="#2b2620" stroke-width="2.5">${ANTHERS}</g>
<g fill="none" stroke="#7a9a4d" stroke-width="5"><path d="M450 438 C450 400 452 365 450 332"/></g>
<ellipse cx="450" cy="322" rx="13" ry="9" fill="#c96a2e" stroke="#2b2620" stroke-width="3"/>
<circle cx="${CX}" cy="${CY}" r="10" fill="#f5c542" stroke="#2b2620" stroke-width="3.5"/>
</g>`;

export default {
  slug: 'lily-drawing',
  subject: 'Lily Drawing',
  captions: [
    'Draw the centre petal.',
    'Add the side petals.',
    'Draw the back petals.',
    'Add the stamens.',
    'Sketch the stem.',
    'Draw the long leaf.',
    'Clean the guide lines.',
    'Colour the lily and finish.',
  ],
  guides,
  layers: [L1, L2, L3, L4, L5, L6, L7],
  colorArt,
};
