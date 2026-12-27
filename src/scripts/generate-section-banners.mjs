import { mkdir, writeFile } from 'node:fs/promises';
import { BANNER as trailCard } from './section-banner-data/paw-print-trail-card.mjs';
import { BANNER as shading } from './section-banner-data/paw-print-shading.mjs';
import { BANNER as beginnerVariation } from './section-banner-data/paw-print-beginner-variation.mjs';
import { BANNER as detailedVariation } from './section-banner-data/paw-print-detailed-variation.mjs';

for (const { slug, name, b64 } of [trailCard, shading, beginnerVariation, detailedVariation]) {
  const dir = new URL(`../../public/images/tutorials/${slug}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL(name, dir), Buffer.from(b64, 'base64'));
}
console.log('section banners generated');
