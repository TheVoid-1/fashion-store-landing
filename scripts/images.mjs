// Responsive AVIF/WebP from the black-and-white masters. Never upscales.
// Usage: npm run images -- <folder with hero.png and <pexels-id>.png masters>
import sharp from 'sharp';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) throw new Error('Pass the masters folder: npm run images -- <folder>');
const ids = ['hero', '16832529', '20087351', '20496636', '27051909', '26100318', '20868085', '12324552'];
const steps = [480, 800, 1200, 1600, 2000, 2400, 3000];
const heroSteps = [400, 640, 900, 1200, 1500];
const manifest = {};

await rm('public/img', { recursive: true, force: true });
await mkdir('public/img', { recursive: true });
for (const id of ids) {
  const src = path.join(dir, `${id}.png`);
  const { width, height } = await sharp(src).metadata();
  const top = Math.min(width, 3000);
  const widths = [...(id === 'hero' ? heroSteps : steps).filter((w) => w < top * 0.93), top];
  manifest[id] = { width, height, widths };
  for (const w of widths) {
    const base = sharp(src).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: id === 'hero' ? 68 : 60, effort: 5 }).toFile(`public/img/${id}-${w}.avif`);
    await base.clone().webp({ quality: id === 'hero' ? 88 : 80, alphaQuality: 100 }).toFile(`public/img/${id}-${w}.webp`);
  }
  console.log(id, width, height, widths.join(' '));
}
await writeFile('src/images.json', JSON.stringify(manifest, null, 2) + '\n');
