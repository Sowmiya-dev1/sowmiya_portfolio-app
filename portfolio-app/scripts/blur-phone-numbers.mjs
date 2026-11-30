/**
 * Blurs the printed phone numbers in the design artwork copies in public/images/design.
 * Reads the untouched originals from ../graphic_designs (never modified) and overwrites
 * only the copies in public/. Not part of the production bundle (not imported by the app).
 *
 * Usage (from portfolio-app):
 *   npm i --no-save sharp
 *   node scripts/blur-phone-numbers.mjs
 *
 * Each region is { left, top, width, height } in the pixel space of the output image.
 * Regions are pixelated and then gaussian blurred, so the digits cannot be read.
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.resolve(root, '..', 'graphic_designs');
const outDir = path.join(root, 'public', 'images', 'design');

const JOBS = [
  { file: 'wallhanging_post.png', regions: [{ left: 272, top: 304, width: 196, height: 40 }] },
  { file: 'craft_bazaar_poster.jpg', regions: [{ left: 545, top: 2030, width: 820, height: 95 }] },
  { file: 'wintercarnival_poster.png', regions: [{ left: 205, top: 335, width: 128, height: 52 }] },
  { file: 'shalom_banner.png', regions: [{ left: 225, top: 121, width: 275, height: 26 }] },
  { file: 'sanitizerholder_post.png', regions: [{ left: 6, top: 181, width: 122, height: 24 }] },
  {
    // The site uses a 1600 px WebP made from the 6.9 MB original PNG; regions are in 1600 px space.
    file: 'home_furnishings_banner.png',
    out: 'home_furnishings_banner-1600.webp',
    resizeWidth: 1600,
    regions: [{ left: 1235, top: 648, width: 275, height: 105 }],
  },
];

async function obscure(buf, r) {
  const small = await sharp(buf)
    .extract(r)
    .resize(Math.max(2, Math.round(r.width / 20)), Math.max(2, Math.round(r.height / 20)), { kernel: 'cubic', fit: 'fill' })
    .toBuffer();
  return sharp(small).resize(r.width, r.height, { kernel: 'nearest', fit: 'fill' }).blur(5).toBuffer();
}

for (const job of JOBS) {
  let pipeline = sharp(path.join(srcDir, job.file));
  if (job.resizeWidth) pipeline = pipeline.resize({ width: job.resizeWidth });
  const { data: base, info } = await pipeline.png().toBuffer({ resolveWithObject: true });
  const overlays = [];
  for (const r of job.regions) overlays.push({ input: await obscure(base, r), left: r.left, top: r.top });
  let out = sharp(base).composite(overlays);
  const target = path.join(outDir, job.out ?? job.file);
  if (target.endsWith('.webp')) out = out.webp({ quality: 82 });
  else if (target.endsWith('.jpg')) out = out.jpeg({ quality: 92 });
  await out.toFile(target);
  console.log(`blurred ${job.regions.length} region(s) -> ${path.relative(root, target)} (${info.width}x${info.height})`);
}


