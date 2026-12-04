// Jellyfish Drawing — FINAL (2026-12-04)
// Layers map exactly to the written tutorial steps in
// drawinging-expansion/content/jellyfish-drawing.md (8 steps).
// All shapes are defined ONCE as constants and reused in layers AND colorArt,
// so the drawing never morphs between steps.

const DOME = `M270 390 C270 268 342 212 450 212 C558 212 630 268 630 390`;
// Scalloped frill along the bottom edge of the bell, drawn left -> right.
// Same scallop geometry as the bottom edge of BELL_FILL (which runs right -> left).
const WAVY = `M270 390 Q300 422 330 390 Q360 422 390 390 Q420 422 450 390 Q480 422 510 390 Q540 422 570 390 Q600 422 630 390`;
// Closed bell for the colour fill: dome left->right, then wavy edge right->left.
const BELL_FILL = `M270 390 C270 268 342 212 450 212 C558 212 630 268 630 390 Q600 422 570 390 Q540 422 510 390 Q480 422 450 390 Q420 422 390 390 Q360 422 330 390 Q300 422 270 390 Z`;

// Frilly oral arms (centre, shorter)
const ORAL_L = `M395 398 C375 432 415 462 395 497 C375 532 405 557 395 585`;
const ORAL_C = `M450 398 C430 438 470 468 450 508 C430 548 460 573 450 605`;
const ORAL_R = `M505 398 C525 432 485 462 505 497 C525 532 495 557 505 585`;
const ORAL_FRILLS = `M395 435 q-20 8 -6 24 M395 500 q-20 8 -6 24 M450 470 q20 8 6 24 M450 540 q20 8 6 24 M505 435 q20 8 6 24 M505 500 q20 8 6 24`;

// Long wavy outer tentacles
const TENT_1 = `M300 402 C282 482 324 562 300 642 C286 692 310 722 296 756`;
const TENT_2 = `M372 408 C356 492 386 572 364 660 C352 702 368 730 356 758`;
const TENT_3 = `M528 408 C544 492 514 572 536 660 C548 702 532 730 544 758`;
const TENT_4 = `M600 402 C618 482 576 562 600 642 C614 692 590 722 604 756`;

// More thin tentacles
const THIN_1 = `M336 406 C324 478 350 548 334 626 C324 676 340 706 332 738`;
const THIN_2 = `M418 410 C408 484 432 554 418 634 C410 682 424 710 416 742`;
const THIN_3 = `M482 410 C492 484 468 554 482 634 C490 682 476 710 484 742`;
const THIN_4 = `M564 406 C576 478 550 548 566 626 C576 676 560 706 568 738`;

// Spots on the bell
const SPOTS = `<circle cx="362" cy="282" r="16"/><circle cx="450" cy="252" r="13"/><circle cx="538" cy="282" r="16"/><circle cx="330" cy="338" r="11"/><circle cx="570" cy="338" r="11"/>`;

// Face
const EYE_L = `<circle cx="408" cy="336" r="14"/>`;
const EYE_R = `<circle cx="492" cy="336" r="14"/>`;
const SMILE = `M428 366 Q450 384 472 366`;

// Bubbles around
const BUBBLES = `<circle cx="202" cy="298" r="14"/><circle cx="176" cy="378" r="9"/><circle cx="216" cy="228" r="10"/><circle cx="698" cy="298" r="14"/><circle cx="724" cy="378" r="9"/><circle cx="684" cy="228" r="10"/>`;

// Step 1 — bell dome only (smooth outline, no scalloped edge yet)
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round"><path d="${DOME}"/></g>`;
// Step 2 — bell frill: the scalloped bottom edge line
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${WAVY}"/></g>`;
// Step 3 — long tentacles: thick outer tentacles + thin tentacles together
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-linecap="round"><g stroke-width="7"><path d="${TENT_1}"/><path d="${TENT_2}"/><path d="${TENT_3}"/><path d="${TENT_4}"/></g><g stroke-width="5"><path d="${THIN_1}"/><path d="${THIN_2}"/><path d="${THIN_3}"/><path d="${THIN_4}"/></g></g>`;
// Step 4 — wavy oral arms: frilly centre ribbons
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round"><path d="${ORAL_L}"/><path d="${ORAL_C}"/><path d="${ORAL_R}"/><path d="${ORAL_FRILLS}" stroke-width="3.5"/></g>`;
// Step 5 — cute face: eyes + smile (cheek blush is colour-only, in colorArt)
const L5 = (s) => `<g stroke="${s}" stroke-width="5" stroke-linecap="round"><g fill="${s}" stroke="none">${EYE_L}${EYE_R}</g><circle cx="413" cy="330" r="4.5" fill="#fff9ee" stroke="none"/><circle cx="497" cy="330" r="4.5" fill="#fff9ee" stroke="none"/><path d="${SMILE}" fill="none"/></g>`;
// Step 6 — spots on the bell + bubbles around it
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="4">${SPOTS}${BUBBLES}</g>`;
// Step 7 — clean the guide lines (empty layer; kit renders all previous layers dark, no guides)
const L7 = (s) => ``;
// Step 8 — colour (empty layer; kit renders colorArt)
const L8 = (s) => ``;

const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<g fill="none" stroke="#c99ae0" stroke-width="7"><path d="${TENT_1}"/><path d="${TENT_2}"/><path d="${TENT_3}"/><path d="${TENT_4}"/></g>
<g fill="none" stroke="#d9b3ec" stroke-width="5"><path d="${THIN_1}"/><path d="${THIN_2}"/><path d="${THIN_3}"/><path d="${THIN_4}"/></g>
<g fill="none" stroke="#e58bb8" stroke-width="6"><path d="${ORAL_L}"/><path d="${ORAL_C}"/><path d="${ORAL_R}"/></g>
<g fill="none" stroke="#e58bb8" stroke-width="3.5"><path d="${ORAL_FRILLS}"/></g>
<path d="${BELL_FILL}" fill="#e6aee0" stroke="#2b2620" stroke-width="5.5"/>
<g fill="#f7d9f2" stroke="none">${SPOTS}</g>
<g fill="#cfeef7" stroke="#2b2620" stroke-width="3.5">${BUBBLES}</g>
<circle cx="408" cy="336" r="14" fill="#2b2620"/>
<circle cx="492" cy="336" r="14" fill="#2b2620"/>
<circle cx="413" cy="330" r="4.5" fill="#ffffff"/>
<circle cx="497" cy="330" r="4.5" fill="#ffffff"/>
<path d="${SMILE}" fill="none" stroke="#2b2620" stroke-width="5"/>
<ellipse cx="378" cy="362" rx="14" ry="8" fill="#f28bb4" opacity="0.75"/>
<ellipse cx="522" cy="362" rx="14" ry="8" fill="#f28bb4" opacity="0.75"/>
</g>`;

export default {
  clarity: true,
  slug: 'jellyfish-drawing',
  subject: 'Jellyfish Drawing',
  guides: null,
  captions: [
    'Draw the bell dome.',
    'Add the bell frill.',
    'Draw the long tentacles.',
    'Add the wavy oral arms.',
    'Draw the cute face.',
    'Add spots and bubbles.',
    'Clean the guide lines.',
    'Colour the jellyfish and finish.',
  ],
  layers: [L1, L2, L3, L4, L5, L6, L7, L8],
  colorArt,
};
