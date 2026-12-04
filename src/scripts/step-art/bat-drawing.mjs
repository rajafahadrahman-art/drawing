// Bat Drawing — 9 steps, from the tutorial's own step list.
// Subject: a cute friendly bat, FRONT view, flying with wings spread.
// Shapes are defined ONCE as constants and reused in layers AND colorArt so the
// drawing never morphs between steps.

// ---- Body + head (dead centre; wide empty space both sides for the wings) ----
const BODY = `<ellipse cx="450" cy="470" rx="62" ry="95"/>`;
const HEAD = `<circle cx="450" cy="348" r="68"/>`;

// ---- Ears: pointed triangles on top of the head, each with a smaller inner triangle ----
const EAR_L = `M408 292 L392 218 L442 278 Z`;
const EAR_R = `M492 292 L508 218 L458 278 Z`;
const EAR_IN_L = `M411 279 L402 238 L429 271 Z`;
const EAR_IN_R = `M489 279 L498 238 L471 271 Z`;

// ---- Wings: top edge sweeps up/out to a sharp tip level with the ears;
// bottom edge returns to the lower body in THREE soft scallop humps.
// Path is open (no Z) so no closing line crosses the body in the outline steps;
// colorArt appends Z to fill the same shape. ----
const WING_L = `M398 432 C325 378 235 332 158 302 Q168 352 200 395 Q237 405 275 470 Q338 465 402 545`;
const WING_R = `M502 432 C575 378 665 332 742 302 Q732 352 700 395 Q663 405 625 470 Q562 465 498 545`;

// ---- Face ----
const EYE_L = `<circle cx="420" cy="342" r="16"/>`;
const EYE_R = `<circle cx="480" cy="342" r="16"/>`;
const NOSE = `M438 364 L462 364 L450 380 Z`;
const SMILE = `M415 388 Q450 412 485 388`;
const FANG_L = `M408 390 L422 390 L415 404 Z`;
const FANG_R = `M478 390 L492 390 L485 404 Z`;

// ---- Wing finger lines (step 7): three per wing, body out toward each hump point ----
const FINGERS_L = `M408 452 L182 320 M408 462 L214 400 M406 475 L284 468`;
const FINGERS_R = `M492 452 L718 320 M492 462 L686 400 M494 475 L616 468`;
// Tiny hook-shaped feet at the body's bottom
const FOOT_L = `M434 562 L434 584 Q434 594 424 592`;
const FOOT_R = `M466 562 L466 584 Q466 594 476 592`;

// Colour-only belly oval (the written colour step asks for a pale pink belly)
const BELLY = `<ellipse cx="450" cy="505" rx="38" ry="48"/>`;

// ---- Layers, mapped exactly to the written steps ----
// L1: body oval.
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5">${BODY}</g>`;
// L2: head circle on top of the body.
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5">${HEAD}</g>`;
// L3: pointed ears + inner ears.
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="5" stroke-linejoin="round"><path d="${EAR_L}"/><path d="${EAR_R}"/><path d="${EAR_IN_L}"/><path d="${EAR_IN_R}"/></g>`;
// L4: left wing.
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round"><path d="${WING_L}"/></g>`;
// L5: right wing (mirror image).
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round"><path d="${WING_R}"/></g>`;
// L6: cute face — big eyes with highlights, tiny triangle nose, smile with a fang at each end.
const L6 = (s) => `<g stroke-linejoin="round"><g fill="${s}" stroke="none"><circle cx="420" cy="342" r="16"/><circle cx="480" cy="342" r="16"/></g><g fill="#ffffff" stroke="none"><circle cx="414" cy="336" r="5"/><circle cx="474" cy="336" r="5"/></g><path d="${NOSE}" fill="none" stroke="${s}" stroke-width="4"/><path d="${SMILE}" fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round"/><path d="${FANG_L}" fill="none" stroke="${s}" stroke-width="3.5"/><path d="${FANG_R}" fill="none" stroke="${s}" stroke-width="3.5"/></g>`;
// L7: wing finger lines + feet.
const L7 = (s) => `<g fill="none" stroke="${s}" stroke-linecap="round"><g stroke-width="3"><path d="${FINGERS_L}"/><path d="${FINGERS_R}"/></g><g stroke-width="4.5"><path d="${FOOT_L}"/><path d="${FOOT_R}"/></g></g>`;
// Step 8 (clean) is an empty layer: with guides:null the kit renders all previous layers dark.
const L8 = (s) => ``;

// ---- Final artwork (step 9, full colour) ----
// Wings soft purple-grey (a touch lighter than the body), inner ears + belly pale pink,
// eyes dark with sparkles. No sky background — the card's paper shows through.
const colorArt = `<g stroke-linecap="round" stroke-linejoin="round">
<path d="${WING_L} Z" fill="#b3a9da" stroke="#2b2620" stroke-width="5.5"/>
<path d="${WING_R} Z" fill="#b3a9da" stroke="#2b2620" stroke-width="5.5"/>
<g fill="none" stroke="#7a6ea8" stroke-width="3"><path d="${FINGERS_L}"/><path d="${FINGERS_R}"/></g>
<g fill="none" stroke="#2b2620" stroke-width="4.5"><path d="${FOOT_L}"/><path d="${FOOT_R}"/></g>
<g fill="#9388c4" stroke="#2b2620" stroke-width="5.5">${BODY}</g>
<g fill="#f6ccd6" stroke="none">${BELLY}</g>
<path d="${EAR_L}" fill="#9388c4" stroke="#2b2620" stroke-width="5"/>
<path d="${EAR_R}" fill="#9388c4" stroke="#2b2620" stroke-width="5"/>
<g fill="#9388c4" stroke="#2b2620" stroke-width="5.5">${HEAD}</g>
<path d="${EAR_IN_L}" fill="#f2b8c6" stroke="none"/>
<path d="${EAR_IN_R}" fill="#f2b8c6" stroke="none"/>
<g fill="#2b2620" stroke="none"><circle cx="420" cy="342" r="16"/><circle cx="480" cy="342" r="16"/></g>
<g fill="#ffffff" stroke="none"><circle cx="414" cy="336" r="5"/><circle cx="474" cy="336" r="5"/><circle cx="426" cy="350" r="2.6"/><circle cx="486" cy="350" r="2.6"/></g>
<path d="${NOSE}" fill="#e77e95" stroke="#2b2620" stroke-width="3.5"/>
<path d="${SMILE}" fill="none" stroke="#2b2620" stroke-width="4.5"/>
<path d="${FANG_L}" fill="#ffffff" stroke="#2b2620" stroke-width="3"/>
<path d="${FANG_R}" fill="#ffffff" stroke="#2b2620" stroke-width="3"/>
</g>`;

export default {
  slug: 'bat-drawing',
  subject: 'Bat Drawing',
  captions: [
    'Draw the body oval.',
    'Add the head.',
    'Add the pointed ears.',
    'Draw the left wing.',
    'Draw the right wing.',
    'Draw the cute face.',
    'Add wing lines and feet.',
    'Clean the guide lines.',
    'Colour the bat and finish.',
  ],
  guides: null,
  layers: [L1, L2, L3, L4, L5, L6, L7, L8],
  colorArt,
};
