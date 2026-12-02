import { mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const GAMES = path.join(ROOT, 'src/assets/games');
const PUBLIC = path.join(ROOT, 'public');

const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#0D0D0F"/>
  <path d="M7 7h18v12.6L19.6 25H7z" fill="#D6A56D"/>
</svg>`;

const jobs = [
  { out: 'og/home.jpg', from: 'anomaly-shift/01-house-exterior.png' },
  { out: 'og/the-taco.jpg', from: 'the-taco/cover.png' },
  { out: 'og/anomaly-shift.jpg', from: 'anomaly-shift/cover.png' },
  { out: 'og/1mb.jpg', from: '1mb/cover.png' },
  { out: 'og/psx-horror-props-vol1-abandoned-motel.jpg', from: 'psx-horror-props-vol1-abandoned-motel/01-screenshot.png' },
  { out: 'og/games.jpg', from: 'the-taco/02-stand-lit.png' },
  { out: 'og/journal.jpg', from: 'the-taco/03-customer.png' },
];

const report = [];

for (const job of jobs) {
  const dest = path.join(PUBLIC, job.out);
  await mkdir(path.dirname(dest), { recursive: true });
  let img = sharp(path.join(GAMES, job.from));
  if (job.crop) img = img.extract(job.crop);
  await img
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: '4:2:0' })
    .toFile(dest);
  const { size } = await stat(dest);
  report.push(`ok   ${job.out.padEnd(22)} ${(size / 1024).toFixed(0)}KB`);
}

// Hero artwork: strip the baked-in objective line and subtitles from the street shot.
const heroDest = path.join(ROOT, 'src/assets/hero-street.png');
await sharp(path.join(GAMES, 'the-taco/01-street.png'))
  .extract({ left: 0, top: 104, width: 1920, height: 800 })
  .png({ compressionLevel: 9 })
  .toFile(heroDest);
report.push(`ok   src/assets/hero-street.png 1920x812`);

// Icons are generated from src/assets/brand/offscript-mark.png.
// Run the icon block below only when the brand mark is missing, so a
// hand-placed favicon.svg / icon files are not overwritten by the build.
const faviconDest = path.join(PUBLIC, 'favicon.svg');
const icon512 = path.join(PUBLIC, 'icon-512.png');
const touch = path.join(PUBLIC, 'apple-touch-icon.png');
try {
  await stat(icon512);
  report.push('keep icon-512.png');
} catch {
  await writeFile(faviconDest, svgIcon);
  await sharp(Buffer.from(svgIcon), { density: 32 * (512 / 32) * 2 }).resize(512, 512).png().toFile(icon512);
  await sharp(Buffer.from(svgIcon), { density: 32 * (180 / 32) * 2 }).resize(180, 180).png().toFile(touch);
  report.push('ok   generated fallback icons');
}

console.log(report.join('\n'));
