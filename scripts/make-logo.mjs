// Turns any logo (SVG, PNG, JPG) into a black-on-transparent square PNG for the
// experience timeline. Dark and saturated areas become solid black, light areas
// become transparent, so every logo matches the site's monochrome look.
//
// Usage:  node scripts/make-logo.mjs <input-file> <id> [--crop-left=0.3]
// Output: public/images/logos/<id>.png  (then set `logo: <id>` in the data file)
import fs from 'node:fs/promises';
import sharp from 'sharp';

const [input, id, ...flags] = process.argv.slice(2);
if (!input || !id) {
  console.error('Usage: node scripts/make-logo.mjs <input-file> <id> [--crop-left=0.3]');
  process.exit(1);
}
const cropLeft = Number((flags.find((f) => f.startsWith('--crop-left=')) || '').split('=')[1]) || 0;

const SIZE = 192;
const PAD = 10;

let image = sharp(input, { density: 600 }).flatten({ background: '#ffffff' });
if (cropLeft) {
  const meta = await sharp(input, { density: 600 }).metadata();
  image = image.extract({ left: 0, top: 0, width: Math.round(meta.width * cropLeft), height: meta.height });
}
const { data, info } = await image.resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: false }).greyscale().raw().toBuffer({ resolveWithObject: true });

// A logo drawn light-on-dark (dark corners) is inverted so the mark is the ink.
const { width, height } = info;
const corners = [0, width - 1, (height - 1) * width, height * width - 1].map((i) => data[i] / 255);
const lightOnDark = corners.reduce((a, b) => a + b, 0) / 4 < 0.4;

const rgba = Buffer.alloc(width * height * 4);
for (let i = 0; i < width * height; i++) {
  const lum = data[i] / 255;
  const darkness = lightOnDark ? lum : 1 - lum;
  // Ramp: anything darker than a light tint becomes fully black; edges stay smooth.
  rgba[i * 4 + 3] = Math.round(Math.min(1, Math.max(0, (darkness - 0.15) / 0.3)) * 255);
}

const inner = SIZE - PAD * 2;
const mark = await sharp(rgba, { raw: { width, height, channels: 4 } })
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 })
  .resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

await fs.mkdir('public/images/logos', { recursive: true });
await sharp({ create: { width: SIZE, height: SIZE, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: mark, left: PAD, top: PAD }])
  .png({ compressionLevel: 9 })
  .toFile(`public/images/logos/${id}.png`);
console.log(`public/images/logos/${id}.png`);
