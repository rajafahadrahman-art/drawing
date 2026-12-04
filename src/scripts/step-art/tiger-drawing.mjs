// Tiger Drawing — FINAL (2026-12-04)
// Head-only tutorial (9 steps, from the written step list in
// drawinging-expansion/content/tiger-drawing.md: "Build a cute tiger head").
// Adapted from the locked full-body cub draft: the body, belly, paws, tail,
// ground line and body/tail stripes are dropped entirely. The head design
// itself (round head, round ears + inner ears, white muzzle, nose/mouth,
// eyes, forehead + cheek stripes, whiskers) is unchanged — the SAME shape
// constants from the draft are reused, wrapped in a translate/scale group
// (T) that scales the head x1.85 around a new centre (450,440), so the head
// fills the frame: head ellipse x 232-668 / y 240-640, ear tops at y ~214,
// whisker tips at x 150 / 750, fur-edge bottom at y ~699.
// Stroke widths inside T are divided by ~1.85 so the rendered line weight
// matches the other tutorials (~5px at card scale).

const HEAD = `<ellipse cx="450" cy="330" rx="118" ry="108"/>`;
const EAR_L = `<circle cx="362" cy="248" r="40"/>`;
const EAR_R = `<circle cx="538" cy="248" r="40"/>`;
const EAR_IN_L = `<circle cx="362" cy="248" r="21"/>`;
const EAR_IN_R = `<circle cx="538" cy="248" r="21"/>`;

const MUZZLE = `<ellipse cx="450" cy="386" rx="72" ry="50"/>`;
const EYE_L = `<circle cx="392" cy="342" r="17"/>`;
const EYE_R = `<circle cx="508" cy="342" r="17"/>`;
const PUPIL_L = `<ellipse cx="392" cy="344" rx="8.5" ry="10"/>`;
const PUPIL_R = `<ellipse cx="508" cy="344" rx="8.5" ry="10"/>`;
const HIGHLIGHTS = `<circle cx="395" cy="339" r="3"/><circle cx="511" cy="339" r="3"/>`;
const NOSE = `M430 376 Q450 368 470 376 Q466 396 450 400 Q434 396 430 376 Z`;
const MOUTH = `M450 400 V412 M450 412 Q436 426 420 418 M450 412 Q464 426 480 418`;

// Bold stripes — same pattern as the draft (forehead + cheeks only).
// Clarity pass: cheek stripes lengthened ~30% (extended inward) so the
// step-6 addition reads instantly at small size.
const STRIPE_HEAD_TOP = `M424 238 V272 M450 230 V268 M476 238 V272`;
const STRIPE_HEAD_SIDE = `M336 348 L378 356 M340 388 L376 383 M564 348 L522 356 M560 388 L524 383`;

const WHISK_L = `M382 384 Q330 372 292 354 M382 396 Q328 396 288 390 M382 408 Q332 420 296 434`;
const WHISK_R = `M518 384 Q570 372 608 354 M518 396 Q572 396 612 390 M518 408 Q568 420 604 434`;

// Fur edges (new for the head-only version, in draft coordinates): one
// jagged line that starts on the left cheek, zigzags across the arc of the
// lower cheeks (cheek fur tufts) and finishes as a jagged neck fur edge
// along the bottom of the head, ending on the right cheek. Valleys reach
// y 470 in draft coords = y ~699 after scaling.
const FUR_EDGE = `M342 368 L324 386 L350 394 L338 416 L366 420 L358 444 L386 440 L384 464 L412 452 L424 468 L444 450 L450 470 L456 450 L476 468 L488 452 L516 464 L514 440 L542 444 L534 420 L562 416 L550 394 L576 386 L558 368`;

// Scale/centre wrapper: draft head centre (450,330) -> (450,440), x1.85.
const T = (inner) => `<g transform="translate(450 440) scale(1.85) translate(-450 -330)">${inner}</g>`;

// Face cross guide only, centred on the scaled head (clarity pass:
// the two dashed construction circles were removed — they cluttered
// every step).
const guides = `<g stroke="#ddd2bd" stroke-width="2.5" stroke-dasharray="9 11" fill="none"><path d="M205 440 H695 M450 195 V685"/></g>`;

const L1 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="3">${HEAD}</g>`);
const L2 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="2.7">${EAR_L}${EAR_R}</g><g fill="none" stroke="${s}" stroke-width="1.9">${EAR_IN_L}${EAR_IN_R}</g>`);
const L3 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="2.7">${MUZZLE}</g>`);
const L4 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="2.4" stroke-linejoin="round"><path d="${NOSE}"/><path d="${MOUTH}" stroke-width="1.9"/></g>`);
const L5 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="2.4">${EYE_L}${EYE_R}</g><g fill="${s}">${PUPIL_L}${PUPIL_R}</g><g fill="#fff9ee">${HIGHLIGHTS}</g>`);
const L6 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round"><path d="${STRIPE_HEAD_TOP}"/></g><g fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round"><path d="${STRIPE_HEAD_SIDE}"/></g>`);
const L7 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="2.85" stroke-linecap="round"><path d="${WHISK_L}"/><path d="${WHISK_R}"/></g><g fill="none" stroke="${s}" stroke-width="2.4" stroke-linejoin="round"><path d="${FUR_EDGE}"/></g>`);
const L8 = () => ``;

const INK = '#2b2620';
const ORANGE = '#f59a23';
const colorArt = T(`<g stroke-linejoin="round" stroke-linecap="round">
<g fill="${ORANGE}" stroke="${INK}" stroke-width="2.7">${EAR_L}${EAR_R}</g>
<g fill="#f6a9bc" stroke="${INK}" stroke-width="1.9">${EAR_IN_L}${EAR_IN_R}</g>
<ellipse cx="450" cy="330" rx="118" ry="108" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/>
<path d="${FUR_EDGE} L342 368 Z" fill="${ORANGE}" stroke="none"/>
<ellipse cx="450" cy="386" rx="72" ry="50" fill="#ffffff" stroke="none"/>
<g fill="none" stroke="${INK}" stroke-width="6"><path d="${STRIPE_HEAD_TOP}"/></g>
<g fill="none" stroke="${INK}" stroke-width="6"><path d="${STRIPE_HEAD_SIDE}"/></g>
<g fill="#ffffff" stroke="${INK}" stroke-width="2.4">${EYE_L}${EYE_R}</g>
<g fill="${INK}">${PUPIL_L}${PUPIL_R}</g>
<g fill="#ffffff">${HIGHLIGHTS}</g>
<path d="${NOSE}" fill="#e86a8a" stroke="${INK}" stroke-width="2.2"/>
<g fill="none" stroke="${INK}" stroke-width="1.9"><path d="${MOUTH}"/></g>
<g fill="none" stroke="${INK}" stroke-width="2.85" stroke-linecap="round"><path d="${WHISK_L}"/><path d="${WHISK_R}"/></g>
<path d="${FUR_EDGE}" fill="none" stroke="${INK}" stroke-width="2.4"/>
</g>`);

export default {
  clarity: true,
  slug: 'tiger-drawing',
  subject: 'Tiger Drawing',
  captions: [
    'Draw the head circle.',
    'Add the ears.',
    'Sketch the muzzle.',
    'Draw the nose and mouth.',
    'Add the eyes.',
    'Draw the face stripes.',
    'Add whiskers and fur edges.',
    'Clean the guide lines.',
    'Colour the tiger and finish.',
  ],
  guides,
  layers: [L1, L2, L3, L4, L5, L6, L7, L8],
  colorArt,
};
