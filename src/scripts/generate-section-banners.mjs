import { mkdir, writeFile } from 'node:fs/promises';
import { BANNER as trailCard } from './section-banner-data/paw-print-trail-card.mjs';
import { BANNER as shading } from './section-banner-data/paw-print-shading.mjs';
import { BANNER as beginnerVariation } from './section-banner-data/paw-print-beginner-variation.mjs';
import { BANNER as detailedVariation } from './section-banner-data/paw-print-detailed-variation.mjs';
import { BANNERS as cowSkull } from './section-banner-data/cow-skull-drawing.mjs';
import { BANNERS as cobra } from './section-banner-data/cobra-drawing.mjs';
import { BANNERS as deerSkull } from './section-banner-data/deer-skull-drawing.mjs';
import { BANNERS as cartoonDog } from './section-banner-data/cartoon-dog-drawing.mjs';
import { BANNERS as rhino } from './section-banner-data/rhino-drawing.mjs';

const ALL = [trailCard, shading, beginnerVariation, detailedVariation, ...cowSkull, ...cobra, ...deerSkull, ...cartoonDog, ...rhino];
for (const { slug, name, b64 } of ALL) {
  const dir = new URL(`../../public/images/tutorials/${slug}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL(name, dir), Buffer.from(b64, 'base64'));
}
console.log(`section banners generated: ${ALL.length}`);
