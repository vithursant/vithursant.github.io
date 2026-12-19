// Writes a WebP copy next to every large raster image in public/images and a
// manifest of intrinsic sizes. Originals are kept so old image URLs still work.
// Runs automatically before `npm run build`; safe to re-run (skips up-to-date files).
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('public/images');
const MAX_WIDTH = 1600;
const MIN_BYTES = 60 * 1024; // don't bother converting small files
const manifest = {};

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let converted = 0;
for await (const file of walk(ROOT)) {
  const ext = path.extname(file).toLowerCase();
  if (!['.png', '.jpg', '.jpeg', '.gif', '.svg'].includes(ext)) continue;
  const url = '/images/' + path.relative(ROOT, file).split(path.sep).join('/');
  let meta;
  try {
    meta = await sharp(file).metadata();
  } catch {
    continue;
  }
  const entry = { width: meta.width, height: meta.height };
  const stat = await fs.stat(file);
  if (['.png', '.jpg', '.jpeg'].includes(ext) && stat.size > MIN_BYTES) {
    const out = file.replace(/\.(png|jpe?g)$/i, '.webp');
    const outStat = await fs.stat(out).catch(() => null);
    if (!outStat || outStat.mtimeMs < stat.mtimeMs) {
      await sharp(file).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
      converted++;
    }
    entry.webp = url.replace(/\.(png|jpe?g)$/i, '.webp');
  }
  manifest[url] = entry;
}

await fs.writeFile(path.join(ROOT, 'manifest.json'), JSON.stringify(manifest, null, 1) + '\n');
console.log(`images: ${Object.keys(manifest).length} indexed, ${converted} converted to WebP`);
