// Spider Drawing — 8 steps, from the tutorial's own step list.
// Subject: a REAL spider on a web (not Spider-Man, no branded character).
// Shapes are defined ONCE as constants and reused in layers AND colorArt so the
// drawing never morphs between steps.

// ---- Web geometry (centre 450,485; outer frame inside x185-715 / y220-750) ----
const SPOKES = `M450 485 L450 220 M450 485 L560 250 M450 485 L660 330 M450 485 L715 485 M450 485 L660 640 M450 485 L560 720 M450 485 L450 750 M450 485 L340 720 M450 485 L240 640 M450 485 L185 485 M450 485 L240 330 M450 485 L340 250`;
const STRAND = `M450 413 L450 358`;
const RING1 = `M450 400 Q466 411 485 410 Q497 428 517 435 Q520 462 535 485 Q520 508 517 535 Q497 542 485 560 Q466 559 450 570 Q434 559 415 560 Q403 542 383 535 Q380 508 365 485 Q380 462 383 435 Q403 428 415 410 Q434 411 450 400 Z`;
const RING2 = `M450 347 Q476 365 507 363 Q526 392 559 404 Q564 448 588 485 Q564 522 559 566 Q526 578 507 607 Q476 605 450 623 Q424 605 393 607 Q374 578 341 566 Q336 522 312 485 Q336 448 341 404 Q374 392 393 363 Q424 365 450 347 Z`;
const RING3 = `M450 294 Q486 319 529 316 Q556 356 601 373 Q607 433 641 485 Q607 537 601 597 Q556 614 529 654 Q486 651 450 676 Q414 651 371 654 Q344 614 299 597 Q293 537 259 485 Q293 433 299 373 Q344 356 371 316 Q414 319 450 294 Z`;
const RING4 = `M450 246 Q496 278 549 274 Q582 324 639 346 Q646 421 688 485 Q646 549 639 624 Q582 646 549 696 Q496 692 450 724 Q404 692 351 696 Q318 646 261 624 Q254 549 212 485 Q254 421 261 346 Q318 324 351 274 Q404 278 450 246 Z`;
const RINGS = [RING1, RING2, RING3, RING4];

// ---- Spider geometry (hanging at the web centre) ----
const ABDOMEN = `<ellipse cx="450" cy="565" rx="78" ry="85"/>`;
const HEAD = `<ellipse cx="450" cy="455" rx="48" ry="42"/>`;
// Front legs: 2 pairs (upper + middle), bent at the knee, feet on the web
const LEG_FL = `M412 440 L335 385 L262 405`;
const LEG_F2L = `M405 470 L315 455 L240 490`;
const LEG_FR = `M488 440 L565 385 L638 405`;
const LEG_F2R = `M495 470 L585 455 L660 490`;
// Back legs: 2 pairs (lower), bent at the knee, feet on the web
const LEG_BL = `M410 510 L320 530 L255 585`;
const LEG_B2L = `M395 600 L340 625 L305 690`;
const LEG_BR = `M490 510 L580 530 L645 585`;
const LEG_B2R = `M505 600 L560 625 L595 690`;
// Details
const SPOTS = `<ellipse cx="412" cy="540" rx="15" ry="11"/><ellipse cx="488" cy="540" rx="15" ry="11"/><ellipse cx="450" cy="585" rx="17" ry="13"/><ellipse cx="418" cy="622" rx="13" ry="10"/><ellipse cx="482" cy="622" rx="13" ry="10"/>`;
const FANGS = `M428 480 L439 518 L449 482 M472 480 L461 518 L451 482`;

// ---- Layers, mapped exactly to the written steps ----
// L1: web radial strands/spokes + the hanging strand the spider sits on.
const L1 = (s) => `<g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round"><path d="${SPOKES}"/><path d="${STRAND}"/></g>`;
// L2: spiral web rings (outer ring slightly thicker so it survives at small size).
const L2 = (s) => `<g fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round">${RINGS.slice(0, 3).map((r) => `<path d="${r}"/>`).join('')}</g><g fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round"><path d="${RING4}"/></g>`;
// L3: round abdomen.
const L3 = (s) => `<g fill="none" stroke="${s}" stroke-width="6">${ABDOMEN}</g>`;
// L4: head / cephalothorax section.
const L4 = (s) => `<g fill="none" stroke="${s}" stroke-width="6" stroke-linecap="round">${HEAD}</g>`;
// L5: all eight legs (front + back pairs together, as written).
const L5 = (s) => `<g fill="none" stroke="${s}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="${LEG_FL}"/><path d="${LEG_F2L}"/><path d="${LEG_FR}"/><path d="${LEG_F2R}"/><path d="${LEG_BL}"/><path d="${LEG_B2L}"/><path d="${LEG_BR}"/><path d="${LEG_B2R}"/></g>`;
// L6: eyes + fangs — eyes enlarged ~2x and fangs ~1.5x longer/wider so the step reads instantly.
// (Abdomen spots have no written step — they appear only in colorArt.)
const L6 = (s) => `<g stroke="${s}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${FANGS}" fill="none"/><circle cx="432" cy="448" r="14" fill="${s}" stroke="none"/><circle cx="468" cy="448" r="14" fill="${s}" stroke="none"/></g>`;
// Step 7 (clean) is an empty layer: with guides:null the kit renders all previous layers dark.
const L7 = (s) => ``;

// ---- Final artwork (step 8, full colour) ----
// Web in grey, spider dark brown with tan spots, outlines #2b2620.
const colorArt = `<g stroke-linecap="round" stroke-linejoin="round">
<g fill="none" stroke="#8a8378" stroke-width="3"><path d="${SPOKES}"/>${RINGS.slice(0, 3).map((r) => `<path d="${r}"/>`).join('')}<path d="${STRAND}"/></g><g fill="none" stroke="#8a8378" stroke-width="4"><path d="${RING4}"/></g>
<g fill="none" stroke="#3a2a1e" stroke-width="5.5"><path d="${LEG_FL}"/><path d="${LEG_F2L}"/><path d="${LEG_FR}"/><path d="${LEG_F2R}"/><path d="${LEG_BL}"/><path d="${LEG_B2L}"/><path d="${LEG_BR}"/><path d="${LEG_B2R}"/></g>
<ellipse cx="450" cy="565" rx="78" ry="85" fill="#4a3220" stroke="#2b2620" stroke-width="6"/>
<ellipse cx="450" cy="455" rx="48" ry="42" fill="#5a4030" stroke="#2b2620" stroke-width="6"/>
<g fill="#d9b380" stroke="none">${SPOTS}</g>
<g fill="#e8dcc3" stroke="#2b2620" stroke-width="3.5"><path d="M428 480 L439 518 L449 482 Z"/><path d="M472 480 L461 518 L451 482 Z"/></g>
<circle cx="432" cy="448" r="14" fill="#ffd98a" stroke="#2b2620" stroke-width="3"/>
<circle cx="468" cy="448" r="14" fill="#ffd98a" stroke="#2b2620" stroke-width="3"/>
<circle cx="436" cy="444" r="4.5" fill="#ffffff" stroke="none"/>
<circle cx="472" cy="444" r="4.5" fill="#ffffff" stroke="none"/>
</g>`;

export default {
  clarity: true,
  slug: 'spider-drawing',
  subject: 'Spider Drawing',
  captions: [
    'Draw the web strands.',
    'Connect the web rings.',
    'Sketch the round abdomen.',
    'Add the head section.',
    'Draw the eight legs.',
    'Add eyes and fangs.',
    'Clean the guide lines.',
    'Colour the spider and finish.',
  ],
  guides: null,
  layers: [L1, L2, L3, L4, L5, L6, L7],
  colorArt,
};
