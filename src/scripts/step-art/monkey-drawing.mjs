// Monkey Drawing — FINAL, 9 steps, from the tutorial's exact step list
// (drawinging-expansion/content/monkey-drawing.md).
// Design: cute sitting monkey, front view — round head, big round ears,
// tan face oval + muzzle, tan belly, arms resting at its sides, hands and
// feet at the base, one long tail curling up the monkey's left side
// (viewer's right), a small fur tuft on top of the head.
// Every shape is defined ONCE as a path constant and reused in both the
// step layers and colorArt, so the drawing never morphs between steps.
// Canvas 900x900, drawing area x150-750, y210-760.
// Construction guide: the light face cross from step 1 lives in `guides`
// so it shows on steps 1-7 and disappears at the clean step (step 8).

const HEAD = `<ellipse cx="450" cy="335" rx="112" ry="102"/>`;
const BODY = `M450 425 C542 425 592 532 592 612 C592 692 532 736 450 736 C368 736 308 692 308 612 C308 532 358 425 450 425 Z`;
const EAR_L = `<circle cx="330" cy="322" r="52"/>`;
const EAR_R = `<circle cx="570" cy="322" r="52"/>`;
const EAR_IN_L = `<circle cx="330" cy="322" r="28"/>`;
const EAR_IN_R = `<circle cx="570" cy="322" r="28"/>`;
const FACE = `<ellipse cx="450" cy="350" rx="84" ry="74"/>`;
const MUZZLE = `<ellipse cx="450" cy="398" rx="54" ry="36"/>`;
const BELLY = `<ellipse cx="450" cy="622" rx="76" ry="88"/>`;
// Arms: filled tube shapes, shoulders at the body sides, resting down to the base.
const ARM_L = `M366 512 C332 542 318 598 330 652 C335 676 362 680 370 658 C358 612 366 562 392 532 C384 516 376 508 366 512 Z`;
const ARM_R = `M534 512 C568 542 582 598 570 652 C565 676 538 680 530 658 C542 612 534 562 508 532 C516 516 524 508 534 512 Z`;
// Legs: bent-leg arcs low on the body, feet drawn over them at the base.
const LEG_L = `M318 622 C306 668 322 702 356 720`;
const LEG_R = `M582 622 C594 668 578 702 544 720`;
const HAND_L = `<ellipse cx="352" cy="672" rx="26" ry="20"/>`;
const HAND_R = `<ellipse cx="548" cy="672" rx="26" ry="20"/>`;
const FOOT_L = `<ellipse cx="356" cy="722" rx="52" ry="24"/>`;
const FOOT_R = `<ellipse cx="544" cy="722" rx="52" ry="24"/>`;
// Tail: single centreline, drawn as a thick outlined tube in colorArt.
const TAIL_PATH = `M566 668 C648 676 700 624 702 552 C704 488 676 438 632 432 C596 427 572 452 580 480 C587 503 612 508 626 494 C637 483 632 464 618 460`;
const EYE_L = `<ellipse cx="416" cy="344" rx="11" ry="16"/>`;
const EYE_R = `<ellipse cx="484" cy="344" rx="11" ry="16"/>`;
const NOSE = `M436 386 Q450 379 464 386 Q461 397 450 399 Q439 397 436 386 Z`;
const SMILE = `M424 408 Q450 428 476 408`;
const TUFT = `M420 248 C428 224 440 222 448 242 C456 220 470 220 478 248`;
const TOES = `M338 714 v14 M356 710 v16 M374 714 v14 M526 714 v14 M544 710 v16 M562 714 v14`;
const FINGERS = `M340 666 v12 M352 664 v14 M364 666 v12 M536 666 v12 M548 664 v14 M560 666 v12`;

// Face cross guide (step 1) — dashed, inside the head circle only.
const guides = `<g stroke="#ddd2bd" stroke-width="2.5" stroke-dasharray="9 11" fill="none"><path d="M450 243 V427 M360 335 H540"/></g>`;

// ---- Step layers, mapped exactly to the tutorial's steps 1-7 ----
// Step 1 — head circle only (the cross guide is in `guides`, above).
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5">${HEAD}</g>`;

// Step 2 — muzzle/face patch + muzzle oval, and both round ears with inner ears.
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5">${EAR_L}${EAR_R}${FACE}</g>
<g fill="none" stroke="${s}" stroke-width="3.5">${EAR_IN_L}${EAR_IN_R}${MUZZLE}</g>`;

// Step 3 — face details: eyes (with pupils + highlights), nose, grin, fur tuft.
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">${EYE_L}${EYE_R}<path d="${NOSE}"/><path d="${SMILE}" stroke-width="4"/><path d="${TUFT}" stroke-width="5"/></g>
<g fill="${s}" stroke="none"><ellipse cx="416" cy="344" rx="6" ry="10"/><ellipse cx="484" cy="344" rx="6" ry="10"/></g>
<g fill="#fff9ee" stroke="none"><circle cx="419" cy="338" r="2.8"/><circle cx="487" cy="338" r="2.8"/></g>`;

// Step 4 — body oval with the belly oval on the front.
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round"><path d="${BODY}"/>${BELLY}</g>`;

// Step 5 — long arms down to the ground, oval hands with finger lines.
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round"><path d="${ARM_L}"/><path d="${ARM_R}"/>${HAND_L}${HAND_R}</g>
<g fill="none" stroke="${s}" stroke-width="3.5" stroke-linecap="round"><path d="${FINGERS}"/></g>`;

// Step 6 — short bent legs splaying out, long feet with toe lines.
const L6 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round"><path d="${LEG_L}"/><path d="${LEG_R}"/>${FOOT_L}${FOOT_R}</g>
<g fill="none" stroke="${s}" stroke-width="3.5" stroke-linecap="round"><path d="${TOES}"/></g>`;

// Step 7 — long tail sweeping out in an S curve into a tight spiral curl.
const L7 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round"><path d="${TAIL_PATH}"/></g>`;

// Step 8 is the clean step (kit renders all layers dark, no guides) — nothing new.
const L8 = (s) => ``;

// ---- Final artwork (step 9: colour) — SAME shapes, full colour, no guides ----
const colorArt = `<g stroke-linejoin="round" stroke-linecap="round">
<path d="${TAIL_PATH}" fill="none" stroke="#2b2620" stroke-width="30"/>
<path d="${TAIL_PATH}" fill="none" stroke="#8a5a33" stroke-width="20"/>
<g fill="#8a5a33" stroke="#2b2620" stroke-width="5">${EAR_L}${EAR_R}</g>
<g fill="#e8b98a" stroke="#2b2620" stroke-width="3.5">${EAR_IN_L}${EAR_IN_R}</g>
<path d="${BODY}" fill="#8a5a33" stroke="#2b2620" stroke-width="5.5"/>
<g fill="none" stroke="#2b2620" stroke-width="5"><path d="${LEG_L}"/><path d="${LEG_R}"/></g>
<g fill="#8a5a33" stroke="#2b2620" stroke-width="5"><path d="${ARM_L}"/><path d="${ARM_R}"/></g>
${BELLY.replace('<ellipse', '<ellipse fill="#f2d3a7" stroke="#2b2620" stroke-width="4.5"')}
<g fill="#f2d3a7" stroke="#2b2620" stroke-width="4.5">${FOOT_L}${FOOT_R}</g>
<g fill="none" stroke="#2b2620" stroke-width="3.5"><path d="${TOES}"/></g>
${HEAD.replace('<ellipse', '<ellipse fill="#8a5a33" stroke="#2b2620" stroke-width="5.5"')}
<path d="${TUFT}" fill="none" stroke="#2b2620" stroke-width="5"/>
${FACE.replace('<ellipse', '<ellipse fill="#f2d3a7" stroke="#2b2620" stroke-width="4.5"')}
${MUZZLE.replace('<ellipse', '<ellipse fill="#f7e3c2" stroke="#2b2620" stroke-width="3.5"')}
<g fill="#f2d3a7" stroke="#2b2620" stroke-width="4.5">${HAND_L}${HAND_R}</g>
<g fill="none" stroke="#2b2620" stroke-width="3.5"><path d="${FINGERS}"/></g>
<g fill="#2b2620">${EYE_L}${EYE_R}</g>
<circle cx="419" cy="338" r="3" fill="#ffffff"/><circle cx="487" cy="338" r="3" fill="#ffffff"/>
<path d="${NOSE}" fill="#d98a68" stroke="#2b2620" stroke-width="3.5"/>
<path d="${SMILE}" fill="none" stroke="#2b2620" stroke-width="4"/>
</g>`;

export default {
  slug: 'monkey-drawing',
  subject: 'Monkey Drawing',
  captions: [
    'Draw the head circle.',
    'Add the muzzle and ears.',
    'Draw the face details.',
    'Sketch the body.',
    'Add the arms.',
    'Draw the legs and feet.',
    'Add the long curly tail.',
    'Clean the guide lines.',
    'Colour the monkey and finish.',
  ],
  guides,
  layers: [L1, L2, L3, L4, L5, L6, L7, L8],
  colorArt,
};
