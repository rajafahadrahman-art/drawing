// Dinosaur Drawing — 10 steps, mapped exactly to the written tutorial.
// Cute long-neck dinosaur (sauropod), SIDE view facing LEFT: huge oval body,
// long slide-like neck climbing up-forward, small blunt head on top, sweeping
// tapered tail at the back-right, two chunky legs with toe bumps, belly line,
// three back spots, happy eye + smile.
// All shapes are defined ONCE as constants and reused in layers AND colorArt
// so the drawing never morphs between steps. Canvas 900x900, art area
// roughly x 150..750, y 210..760 (whole dinosaur shifted down so the head
// top, y~181, stays clear of the card header zone).

// ---- Shared shape constants ----
const BODY = `<ellipse cx="490" cy="500" rx="215" ry="150"/>`;

// Neck: two long parallel curves, front edge and back edge, a little closer
// together at the top than at the base.
const NECK_FRONT = `M330 410 C305 360 280 326 255 275`;
const NECK_BACK = `M385 380 C362 335 338 308 310 265`;
// Same neck as one closed shape (colour step only).
const NECK_SHAPE = `M330 412 C305 360 280 324 255 275 L310 265 C338 308 362 335 385 382 C368 398 349 406 330 412 Z`;

// Small horizontal head oval at the top of the neck, front round and blunt.
const HEAD = `<ellipse cx="255" cy="250" rx="58" ry="34"/>`;

// Tail: wide base where it joins the body, one long shape sweeping out and
// down to a soft point low at the back-right (written step 4 wording).
const TAIL = `M678 432 C724 458 746 512 744 592 C743 622 738 642 730 656 C712 626 696 606 678 618 C690 560 688 492 678 432 Z`;

// Legs: open-top outlines (sides emerge from under the body), flat feet with
// three small toe bumps on the front edge. Front leg below the neck, back leg
// below the tail.
const LEG_FRONT = `M323 598 V692 Q323 714 337 714 H373 Q387 714 387 700 V600`;
const LEG_BACK = `M583 600 V692 Q583 714 597 714 H633 Q647 714 647 700 V602`;
const TOES_FRONT = `M323 664 q-10 5 0 13 M323 682 q-10 5 0 13`;
const TOES_BACK = `M583 664 q-10 5 0 13 M583 682 q-10 5 0 13`;

// Belly line: one long curve inside the body bottom, front leg to back leg.
const BELLY = `M375 585 Q490 640 605 580`;

// Spots: big mid-back, medium near the neck, small near the tail.
const SPOT_BIG = `<circle cx="520" cy="415" r="34"/>`;
const SPOT_MED = `<circle cx="400" cy="400" r="24"/>`;
const SPOT_SMALL = `<circle cx="640" cy="430" r="16"/>`;

// Face: round eye (pupil + highlight), smile along the front of the head,
// one tiny nostril dot above the smile.
const EYE = `<circle cx="232" cy="240" r="9"/>`;
const EYE_DOT = `<circle cx="235" cy="237" r="3"/>`;
const SMILE = `M205 263 Q222 276 241 268`;
const NOSTRIL = `<circle cx="213" cy="252" r="3.5"/>`;

// Placement transform — applied to EVERY layer and colorArt (not the guides):
// scales the whole drawing x0.90 around its centre (450,485) and shifts it
// ~30px right and ~15px down, so on the featured/OG cards the head sits clear
// of the title text. Shapes are unchanged, only placed. (Same pattern as wolf.)
const T = (inner) => `<g transform="translate(75 64) scale(0.90)">${inner}</g>`;

// ---- Progressive layers (mapped exactly to the written steps) ----
// Step 1: body oval only.
const L1 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${BODY}</g>`);

// Step 2: the long neck — two parallel curves climbing up and forward.
const L2 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round"><path d="${NECK_FRONT}"/><path d="${NECK_BACK}"/></g>`);

// Step 3: small head oval on top of the neck.
const L3 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round">${HEAD}</g>`);

// Step 4: sweeping tail at the back of the body.
const L4 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"><path d="${TAIL}"/></g>`);

// Step 5: two chunky legs with toe bumps.
const L5 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round">
<path d="${LEG_FRONT}"/><path d="${LEG_BACK}"/><path d="${TOES_FRONT}" stroke-width="4"/><path d="${TOES_BACK}" stroke-width="4"/></g>`);

// Step 6: belly line inside the body bottom.
const L6 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round"><path d="${BELLY}"/></g>`);

// Step 7: three body spots.
const L7 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round">${SPOT_BIG}${SPOT_MED}${SPOT_SMALL}</g>`);

// Step 8: eye and smile (+ nostril dot).
const L8 = (s) => T(`<g fill="none" stroke="${s}" stroke-width="4.5" stroke-linecap="round">
<circle cx="232" cy="240" r="9" fill="${s}" stroke="none"/>
<circle cx="235" cy="237" r="3" fill="#fff9ee" stroke="none"/>
<path d="${SMILE}"/>
<circle cx="213" cy="252" r="3.5" fill="${s}" stroke="none"/></g>`);

// Step 9: clean the guide lines (empty layer — kit renders all previous dark, no guides).
const L9 = (s) => ``;

// Step 10: colour — colorArt below takes over (this layer is never rendered).
const L10 = (s) => ``;

// ---- Final colour artwork (step 10 / featured + OG source) ----
// Fresh green body, pale creamy-green belly patch below the belly line,
// deeper green spots, grass tuft at the feet (colour step only).
const GREEN = '#5cb85c';
const GREEN_DEEP = '#379e46';
const GREEN_DARK = '#2e8b3a';
const BELLY_FILL = '#dff0c8';
const INK = '#2b2620';

const colorArt = T(`<g stroke-linejoin="round" stroke-linecap="round">
<clipPath id="dinoBodyClip"><ellipse cx="490" cy="500" rx="215" ry="150"/></clipPath>
<path d="${TAIL}" fill="${GREEN}" stroke="${INK}" stroke-width="5.5"/>
<path d="${LEG_BACK}" fill="${GREEN_DARK}" stroke="${INK}" stroke-width="5"/>
<path d="${TOES_BACK}" fill="none" stroke="${INK}" stroke-width="4"/>
<path d="${NECK_SHAPE}" fill="${GREEN}" stroke="${INK}" stroke-width="5.5"/>
<ellipse cx="490" cy="500" rx="215" ry="150" fill="${GREEN}" stroke="${INK}" stroke-width="5.5"/>
<g clip-path="url(#dinoBodyClip)"><path d="M350 578 Q490 648 640 575 L700 700 L300 700 Z" fill="${BELLY_FILL}"/></g>
<path d="${BELLY}" fill="none" stroke="${INK}" stroke-width="4.5"/>
<path d="${LEG_FRONT}" fill="${GREEN}" stroke="${INK}" stroke-width="5"/>
<path d="${TOES_FRONT}" fill="none" stroke="${INK}" stroke-width="4"/>
<g fill="${GREEN_DEEP}" stroke="${INK}" stroke-width="4">${SPOT_BIG}${SPOT_MED}${SPOT_SMALL}</g>
<ellipse cx="255" cy="250" rx="58" ry="34" fill="${GREEN}" stroke="${INK}" stroke-width="5.5"/>
<circle cx="232" cy="240" r="9" fill="${INK}"/>
<circle cx="235" cy="237" r="3" fill="#ffffff"/>
<path d="${SMILE}" fill="none" stroke="${INK}" stroke-width="4.5"/>
<circle cx="213" cy="252" r="3.5" fill="${INK}"/>
<g fill="none" stroke="${GREEN_DARK}" stroke-width="5">
<path d="M292 730 q4 -18 12 -26 M308 732 q-2 -16 -8 -24 M628 730 q4 -18 12 -26 M644 732 q-2 -16 -8 -24 M470 734 q4 -16 11 -24"/></g>
</g>`);

export default {
  slug: 'dinosaur-drawing',
  subject: 'Dinosaur Drawing',
  captions: [
    'Draw the body oval.',
    'Draw the long neck.',
    'Add the small head.',
    'Draw the sweeping tail.',
    'Add the chunky legs.',
    'Draw the belly line.',
    'Add the body spots.',
    'Add the eye and smile.',
    'Clean the guide lines.',
    'Colour the dinosaur and finish.',
  ],
  layers: [L1, L2, L3, L4, L5, L6, L7, L8, L9, L10],
  colorArt,
};
