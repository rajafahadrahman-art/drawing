// Materialises the remade category banners for 6 categories.
//
// The banners are stored as base64 text in src/scripts/category-banners-data/<slug>.mjs
// (the GitHub connector used for this repo can only push UTF-8 text, so the
// WebP binaries cannot be committed directly). This script decodes them into
// public/images/categories/<slug>.webp during prebuild. It is wired LAST in
// prebuild, after generate-images.mjs has rendered the SVG line-art category
// banners, so for these 6 categories the group-scene artwork (built from the
// tutorials' own colour artwork) replaces the abstract line icon at the exact
// same path/URL. The other categories keep their generated line-art banners.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataDir = path.join(root, 'src/scripts/category-banners-data');
const outDir = path.join(root, 'public/images/categories');

let written = 0;
for (const file of fs.readdirSync(dataDir).filter((f) => f.endsWith('.mjs'))) {
  const slug = file.replace(/\.mjs$/, '');
  const { default: b64 } = await import(path.join(dataDir, file));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `${slug}.webp`), Buffer.from(b64, 'base64'));
  written += 1;
}
console.log(`generate-category-banners: wrote ${written} category banners`);
