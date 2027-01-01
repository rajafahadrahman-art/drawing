// System-v2 step images — Illustration System v2 rollout (Batch 1).
// Runs LAST in prebuild, after every other generator, so for the 10 converted
// tutorials its outputs win over the card-style images written earlier in the
// chain by generate-step-images.mjs (build order decides the winner here).
//
// Artwork modules live in src/scripts/step-art-v2/<slug>.mjs and are
// self-contained: they export { NAVY, CORAL, CREAM, LAYERS, stepInner,
// finalInner, colorInner, pageWrap } on a 1200x1200 canvas. Each step image
// is a cumulative reveal of one master illustration: previous layers in navy,
// only the newest layer in coral.
//
// Outputs per tutorial (public/images/tutorials/<slug>/):
//   <slug>-step-<k>.webp  1200x1200 step reveals, k = 1..stepCount
//   <slug>-final.webp     1200x1200 all-navy final outline
//   <slug>-color.webp     1200x1200 colour version
//   <slug>.webp           featured image, 1200x800 (colour art, cream letterbox)
//   <slug>-og.webp        OG image, 1200x630 (colour art, cream letterbox)
// Featured/OG keep the exact paths and dimensions the site already declares
// in frontmatter (featuredImageWidth 1200 / featuredImageHeight 800).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const projectRoot = fileURLToPath(new URL('../..', import.meta.url));
const publicDir = path.join(projectRoot, 'public');
const artDir = path.join(projectRoot, 'src', 'scripts', 'step-art-v2');
const contentDir = path.join(projectRoot, 'src', 'content', 'tutorials');

const SLUGS = [
  'basketball-drawing',
  'cherry-blossom-drawing',
  'elephant-drawing',
  'jellyfish-drawing',
  'lily-drawing',
  'monkey-drawing',
  'penguin-drawing',
  'spider-drawing',
  'tiger-drawing',
  'wolf-drawing',
  // Batch 3 (21 new tutorials, Illustration System v2 from the start).
  'alligator-drawing',
  'camel-drawing',
  'cheetah-drawing',
  'giraffe-drawing',
  'goat-drawing',
  'gorilla-drawing',
  'hamster-drawing',
  'hippo-drawing',
  'lizard-drawing',
  'mouse-drawing',
  'otter-drawing',
  'pig-drawing',
  'raccoon-drawing',
  'rat-drawing',
  'red-panda-drawing',
  'sheep-drawing',
  'sloth-drawing',
  'squirrel-drawing',
  'teddy-bear-drawing',
  'toad-drawing',
  'zebra-drawing',
  // Batch 4 Day 1 (5 new tutorials, Illustration System v2 from the start).
  'bull-drawing',
  'cat-drawing',
  'coyote-drawing',
  'hedgehog-drawing',
  'koala-drawing',
  't-rex-drawing',
  // Batch 4 Day 2 (5 new tutorials, exact-outline 15-step sets).
  'moose-drawing',
  'golden-retriever-drawing',
  'jaguar-drawing',
  'donkey-drawing',
  'crocodile-drawing',
  // Batch 4 Day 3 (5 new tutorials, exact-outline sets, varied step counts).
  'buffalo-drawing',
  'kangaroo-drawing',
  'highland-cow-drawing',
  'black-panther-drawing',
  'arctic-fox-drawing',
  'guinea-pig-drawing',
  'german-shepherd-drawing',
  'chameleon-drawing',
  'pug-drawing',
  'panther-drawing',
  // Batch 4 Day 5 (5 new tutorials, exact-outline sets, varied step counts).
  'kitten-drawing',
  'husky-drawing',
  'triceratops-drawing',
  'paw-print-drawing',
  'capybara-drawing',
  // Day 6 (5 new tutorials, exact-outline sets, varied step counts, auto-publish).
  'panda-drawing-easy',
  'rooster-drawing',
  'corgi-drawing',
  'ferret-drawing',
  'beaver-drawing',
  // Day 7 (5 new tutorials, exact-outline sets, varied step counts, auto-publish).
  'cat-paw-drawing',
  'horse-head-drawing',
  'snow-leopard-drawing',
  'leopard-drawing',
  'lamb-drawing',
  // Day 8 (5 new tutorials, exact-outline sets, varied step counts, auto-publish).
  'cow-skull-drawing',
  'cobra-drawing',
  'deer-skull-drawing',
  'cartoon-dog-drawing',
  'rhino-drawing',
  // Day 9 (5 new tutorials, exact-outline sets, varied step counts, auto-publish).
  'elk-drawing',
  'grizzly-bear-drawing',
  'bobcat-drawing',
  'bearded-dragon-drawing',
  'pitbull-drawing',
  // Day 10 (5 new tutorials, exact-outline sets, varied step counts, auto-publish).
  'spinosaurus-drawing',
  'chihuahua-drawing',
  'french-bulldog-drawing',
  'armadillo-drawing',
  'llama-drawing',
];

async function stepCountFor(slug) {
  const raw = await fs.readFile(path.join(contentDir, `${slug}.md`), 'utf8');
  const m = raw.match(/^stepCount:\s*(\d+)\s*$/m);
  if (!m) throw new Error(`v2-step-images: no stepCount in content for ${slug}`);
  return Number(m[1]);
}

let written = 0;
async function processSlug(slug) {
  const mod = (await import(path.join(artDir, `${slug}.mjs`)));
  const steps = await stepCountFor(slug);
  if (mod.LAYERS.length !== steps) {
    throw new Error(`v2-step-images: ${slug} LAYERS=${mod.LAYERS.length} but content stepCount=${steps}`);
  }
  const outDir = path.join(publicDir, 'images', 'tutorials', slug);
  await fs.mkdir(outDir, { recursive: true });

  // Remove stale step files above the new step count (e.g. a tutorial that
  // went from 8 steps to 7) so no orphan card-style step survives.
  for (const f of await fs.readdir(outDir)) {
    const m = f.match(new RegExp(`^${slug}-step-(\\d+)\\.webp$`));
    if (m && Number(m[1]) > steps) {
      await fs.unlink(path.join(outDir, f));
    }
  }

  for (let k = 1; k <= steps; k++) {
    await sharp(Buffer.from(mod.pageWrap(mod.stepInner(k))))
      .webp({ quality: 92, effort: 1 })
      .toFile(path.join(outDir, `${slug}-step-${k}.webp`));
    written++;
  }

  await sharp(Buffer.from(mod.pageWrap(mod.finalInner())))
    .webp({ quality: 92, effort: 1 })
    .toFile(path.join(outDir, `${slug}-final.webp`));
  written++;

  const colorSvg = Buffer.from(mod.pageWrap(mod.colorInner()));
  await sharp(colorSvg)
    .webp({ quality: 92, effort: 1 })
    .toFile(path.join(outDir, `${slug}-color.webp`));
  written++;

  // Featured (1200x800) + OG (1200x630) from the colour artwork, letterboxed
  // on the system's own cream so the square art sits seamlessly.
  await sharp(colorSvg)
    .resize(1200, 800, { fit: 'contain', background: mod.CREAM })
    .webp({ quality: 88, effort: 1 })
    .toFile(path.join(outDir, `${slug}.webp`));
  written++;
  await sharp(colorSvg)
    .resize(1200, 630, { fit: 'contain', background: mod.CREAM })
    .webp({ quality: 88, effort: 1 })
    .toFile(path.join(outDir, `${slug}-og.webp`));
  written++;
}
const queue = [...SLUGS];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) await processSlug(queue.shift());
}));
console.log(`v2-step-images: wrote ${written} images for ${SLUGS.length} tutorials`);
