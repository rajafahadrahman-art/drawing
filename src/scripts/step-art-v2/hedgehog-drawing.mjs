// Drawinging.com Illustration System v2 — HEDGEHOG master artwork.
// ONE master illustration, divided into 8 cumulative layers.
// Every step image is a reveal of THIS module: previous layers in navy,
// only the newest layer in coral. Elements never move between steps.
// Canvas 1200x1200, cream background, stroke ~10px round caps/joins.
//
// Subject: cute hedgehog in side view facing LEFT. A big dome body whose
// outline is ONE zigzag path of soft rounded spike bumps; a small pointed
// face peeking out at the front; one small round ear as a bump on the
// face's top edge; four tiny feet under the dome.
//
// Join discipline (systematic checks):
//  - The face's back edge is a shared construction edge: drawn while the
//    face stands alone (steps 2-3), ERASED from step 4 onward once the
//    dome arrives, so face + dome read as ONE silhouette boundary.
//  - Every colour fill is bounded by the exact outline paths (or a chord
//    that lies on the outline), so no fill hangs outside any line.

export const NAVY = '#27364B';
export const CORAL = '#FF765E';
export const CREAM = '#FFF9F0';
const SW = 10; // stroke width

const S = (d, c) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---- Shared path constants (single source of truth for outline + colour) ----
// Junctions where face and dome meet: J1 top (455,448), J2 bottom (448,656).
// Face: top curve J1 -> nose tip (240,560) -> bottom curve -> J2 -> back edge -> J1.
const FACE_D =
  'M455 448 C378 466 298 503 240 560 C296 618 375 652 448 656 C464 584 464 514 455 448 Z';
// Merged variant (step 4 onward): identical but WITHOUT the back edge segment.
const FACE_OPEN_D =
  'M455 448 C378 466 298 503 240 560 C296 618 375 652 448 656';
const SMILE_D = 'M256 578 C274 595 299 598 320 585';
// Ear: a round bump whose endpoints lie exactly ON the face's top curve
// (computed points at t=0.10 and t=0.25 of that curve), so the curve itself
// forms the bump's base — one boundary, no double line.
const EAR_D =
  'M432 454 C438 418 430 396 413 395 C396 394 386 418 389 448 C390 456 393 461 397 465';
const INNER_EAR_D = 'M423 445 C426 422 421 409 412 409 C403 409 399 424 401 446';
// Dome: ONE spiky outline. Starts at J1, zigzags over the top and down the
// back (each Q is one soft rounded spike), then the smooth belly edge to J2.
const DOME_D =
  'M455 448 Q462 388 512 382 Q532 326 578 338 Q608 288 652 312 Q690 268 730 302 ' +
  'Q774 268 808 312 Q856 292 878 344 Q926 340 932 398 Q978 410 966 470 Q1004 500 978 552 ' +
  'Q1002 596 962 632 Q966 682 918 690 C760 700 600 678 448 656';
// Feet: open bumps whose endpoints sit on the dome's belly edge.
const FEET_D = [
  'M540 668 C537 698 547 726 566 726 C585 726 594 699 592 678',
  'M640 684 C637 712 647 730 666 730 C685 730 693 713 692 690',
  'M760 692 C757 720 767 734 786 734 C805 734 813 718 812 694',
  'M852 695 C850 721 858 732 876 732 C894 732 900 718 898 691',
];
const SPIKES_UPPER_D = [
  'M548 448 C562 432 582 426 600 430',
  'M648 386 C664 372 684 368 700 374',
  'M762 362 C778 350 798 348 812 356',
  'M862 396 C876 386 894 386 906 396',
];
const SPIKES_LOWER_D = [
  'M566 556 C582 544 602 542 618 548',
  'M690 512 C706 500 726 498 742 506',
  'M812 500 C828 490 846 490 860 498',
  'M700 616 C716 606 734 606 748 612',
];
const CHEEK_D = 'M352 578 C366 587 380 587 392 579';
const TOES_D = [
  'M566 706 C564 713 564 719 566 724',
  'M666 712 C664 719 664 724 666 729',
  'M786 716 C784 723 784 728 786 733',
  'M876 714 C874 721 874 726 876 731',
];

// Nose: small circle right at the face tip, fully inside the face outline.
const circ = (cx, cy, r) => {
  const k = r * 0.5523; // numeric — never a string, or `cx + k` concatenates
  const f = (v) => Math.round(v * 10) / 10;
  return (
    `M${f(cx - r)} ${f(cy)} C${f(cx - r)} ${f(cy - k)} ${f(cx - k)} ${f(cy - r)} ${f(cx)} ${f(cy - r)} ` +
    `C${f(cx + k)} ${f(cy - r)} ${f(cx + r)} ${f(cy - k)} ${f(cx + r)} ${f(cy)} ` +
    `C${f(cx + r)} ${f(cy + k)} ${f(cx + k)} ${f(cy + r)} ${f(cx)} ${f(cy + r)} ` +
    `C${f(cx - k)} ${f(cy + r)} ${f(cx - r)} ${f(cy + k)} ${f(cx - r)} ${f(cy)} Z`
  );
};
const NOSE_D = circ(254, 555, 11);

// Eye: filled oval (in the layer colour) with a permanent cream highlight.
function eye(cx, cy, w, h, c) {
  const d = `M${cx} ${cy - h} C${cx + w} ${cy - h} ${cx + w + 3} ${cy - h * 0.2} ${cx + w} ${cy + h * 0.55} C${cx + w * 0.6} ${cy + h} ${cx - w * 0.6} ${cy + h} ${cx - w} ${cy + h * 0.55} C${cx - w - 3} ${cy - h * 0.2} ${cx - w} ${cy - h} ${cx} ${cy - h} Z`;
  return `<path d="${d}" fill="${c}"/>` +
    `<circle cx="${cx - w * 0.32}" cy="${cy - h * 0.38}" r="5.5" fill="${CREAM}"/>`;
}

// ---- The 8 layers. layers[i] is what step i+1 ADDS. ----
// Layer 2 (face) takes a `merged` flag: full closed face while it stands
// alone (steps 2-3); from step 4 onward the shared back edge is erased.
export const LAYERS = [
  // 1 — eye + nose dot
  (c) => eye(335, 545, 17, 21, c) + S(NOSE_D, c),
  // 2 — face outline + smile
  (c, merged) => S(merged ? FACE_OPEN_D : FACE_D, c) + S(SMILE_D, c),
  // 3 — ear (bump on the face's top edge)
  (c) => S(EAR_D, c),
  // 4 — spiky dome outline (one zigzag path + belly edge)
  (c) => S(DOME_D, c),
  // 5 — four tiny feet
  (c) => FEET_D.map((d) => S(d, c)).join(''),
  // 6 — upper inner spike detail lines
  (c) => SPIKES_UPPER_D.map((d) => S(d, c)).join(''),
  // 7 — lower inner spike detail lines
  (c) => SPIKES_LOWER_D.map((d) => S(d, c)).join(''),
  // 8 — details: inner ear, cheek, toe lines
  (c) => S(INNER_EAR_D, c) + S(CHEEK_D, c) + TOES_D.map((d) => S(d, c)).join(''),
];

const NSTEPS = LAYERS.length;

// Inner SVG for step k (1..8): layers before k in navy, layer k in coral.
export function stepInner(k) {
  const merged = k >= 4; // dome exists from step 4 onward
  const parts = [];
  for (let i = 0; i < k - 1; i++) parts.push(LAYERS[i](NAVY, merged));
  parts.push(LAYERS[k - 1](CORAL, merged));
  return parts.join('\n');
}

// Inner SVG for the final outline: every layer navy, face merged.
export function finalInner() {
  return LAYERS.map((l) => l(NAVY, true)).join('\n');
}

// ---- Fully coloured version of the same master ----
const BROWN = '#B3814D'; // warm brown spikes
const FACE_FILL = '#FBEED3'; // pale cream face + feet
const PINK = '#F6A9BC'; // ear + nose
// Dome fill: the dome outline itself, closed by the face's back-edge curve
// (a fill boundary only — it is never stroked in the merged drawing).
const DOME_FILL_D = DOME_D + ' C464 584 464 514 455 448 Z';
// Ear fill: the ear arc closed by a chord that lies on the face's top curve
// (curve deviates from this chord by <1px between the endpoints).
const EAR_FILL_D = EAR_D + ' L432 454 Z';

export function colorInner() {
  return [
    // feet fills first (dome fill covers any overshoot above the belly edge)
    FEET_D.map((d) => `<path d="${d} Z" fill="${FACE_FILL}"/>`).join(''),
    // dome (brown) then face (cream) — they share the exact back-edge curve
    `<path d="${DOME_FILL_D}" fill="${BROWN}"/>`,
    `<path d="${FACE_D}" fill="${FACE_FILL}"/>`,
    // ear + nose pink fills
    `<path d="${EAR_FILL_D}" fill="${PINK}"/>`,
    `<path d="${NOSE_D}" fill="${PINK}"/>`,
    // full navy outline of the master on top
    finalInner(),
  ].join('\n');
}

export function pageWrap(inner) {
  // Master spans x 235-1010, y 268-740; shift so it sits centred on canvas.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="${CREAM}"/>
<g transform="translate(-22 96)">
${inner}
</g>
</svg>`;
}

export { NSTEPS };
