import { mkdir, writeFile, stat, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const CDN = 'https://img.itch.zone/';
const OUT = path.resolve(import.meta.dirname, '../src/assets/games');

/**
 * Original artwork published on the developer's own itch.io pages.
 * Each entry maps a CDN asset to a stable local filename.
 * @type {{slug:string, files:{url:string, file:string}[]}[]}
 */
const GAMES = [
  {
    slug: 'the-taco',
    files: [
      { file: 'cover.png', url: 'aW1hZ2UvNDE4MDc0NS8yOTU2NDA5MC5wbmc=/original/f7IQhM.png' },
      { file: '01-street.png', url: 'aW1hZ2UvNDE4MDc0NS8zMjI0MDgzNC5wbmc=/original/vjXudY.png' },
      { file: '02-stand-lit.png', url: 'aW1hZ2UvNDE4MDc0NS8zMjI0MDgzNS5wbmc=/original/23YjXP.png' },
      { file: '03-customer.png', url: 'aW1hZ2UvNDE4MDc0NS8zMjI0MDgzNi5wbmc=/original/mqB5aG.png' },
      { file: '04-counter.png', url: 'aW1hZ2UvNDE4MDc0NS8zMjI0MDgzOC5wbmc=/original/tvRYEN.png' },
    ],
  },
  {
    slug: 'anomaly-shift',
    files: [
      { file: 'cover.png', url: 'aW1hZ2UvNDY5NTE2MS8zMTczNDc4MC5wbmc=/original/BwUrnr.png' },
      { file: '01-house-exterior.png', url: 'aW1hZ2UvNDY5NTE2MS8zMTYzODEzNS5wbmc=/original/VD8HoC.png' },
      { file: '02-bedroom-tv.png', url: 'aW1hZ2UvNDY5NTE2MS8zMTczNDc4Mi5wbmc=/original/c0XsO2.png' },
      { file: '03-bedroom-light.png', url: 'aW1hZ2UvNDY5NTE2MS8zMTczNDc3OS5wbmc=/original/Ynk10b.png' },
      { file: '04-bathroom-figure.png', url: 'aW1hZ2UvNDY5NTE2MS8zMTczNDc3OC5wbmc=/original/FlZSvM.png' },
      { file: '05-living-room.png', url: 'aW1hZ2UvNDY5NTE2MS8zMTczNDc4MS5wbmc=/original/mZofgV.png' },
    ],
  },
  {
    slug: '1mb',
    files: [
      { file: 'cover.png', url: 'aW1hZ2UvNTQzNzI1OC8zMjc2ODQyOS5wbmc=/original/%2BR9qG9.png' },
      { file: '01-title.png', url: 'aW1hZ2UvNTQzNzI1OC8zMjc2ODQyOC5wbmc=/original/cCipLX.png' },
      { file: '02-corridor.png', url: 'aW1hZ2UvNTQzNzI1OC8zMjc2ODQzMi5wbmc=/original/oG4Zja.png' },
      { file: '03-bsod.png', url: 'aW1hZ2UvNTQzNzI1OC8zMjc2ODQyNy5wbmc=/original/evI47x.png' },
      { file: '04-camera-prompt.png', url: 'aW1hZ2UvNTQzNzI1OC8zMjc2ODQzMC5wbmc=/original/Ou9h1R.png' },
    ],
  },
  {
    slug: 'psx-horror-props-vol1-abandoned-motel',
    files: [
      { file: 'cover.png', url: 'aW1nLzMzNTU5OTQ1LmdpZg==/original/XM9Pca.gif', convert: 'gif-first-frame' },
      { file: '01-screenshot.png', url: 'aW1hZ2UvNTQ5OTQwMC8zMzU2MDA5My5wbmc=/original/zc%2FLRK.png' },
      { file: '02-screenshot.png', url: 'aW1hZ2UvNTQ5OTQwMC8zMzU2MDA5NC5wbmc=/original/W%2Bai2H.png' },
      { file: '03-screenshot.png', url: 'aW1hZ2UvNTQ5OTQwMC8zMzU2MDA5NS5wbmc=/original/I4lxTh.png' },
      { file: '04-screenshot.png', url: 'aW1hZ2UvNTQ5OTQwMC8zMzU2MDA5Ni5wbmc=/original/vyeGIu.png' },
      { file: '05-screenshot.png', url: 'aW1hZ2UvNTQ5OTQwMC8zMzU2MDA5Ny5wbmc=/original/dlWx1r.png' },
      { file: '06-screenshot.png', url: 'aW1hZ2UvNTQ5OTQwMC8zMzU2MDA5OC5wbmc=/original/f2ln8d.png' },
    ],
  },
];

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (offscript-interactive asset fetch)' },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf;
}

const report = [];
let failed = 0;

for (const game of GAMES) {
  const dir = path.join(OUT, game.slug);
  await mkdir(dir, { recursive: true });

  const expected = new Set(game.files.map((f) => f.file));
  for (const existing of await readdir(dir)) {
    if (!expected.has(existing)) {
      await rm(path.join(dir, existing));
      report.push(`rm   ${game.slug}/${existing} (stale)`);
    }
  }

  for (const { file, url, convert } of game.files) {
    const dest = path.join(dir, file);
    try {
      const buf = await download(CDN + url, dest);
      if (convert === 'gif-first-frame') {
        await sharp(buf, { page: 0 }).png().toFile(dest);
      }
      const meta = await sharp(dest).metadata();
      const { size } = await stat(dest);
      report.push(
        `ok   ${game.slug}/${file.padEnd(24)} ${meta.width}x${meta.height} ${(size / 1024).toFixed(0)}KB`,
      );
    } catch (err) {
      failed++;
      report.push(`FAIL ${game.slug}/${file}  ${err.message}`);
    }
  }
}

console.log(report.join('\n'));
console.log(`\n${report.filter((r) => r.startsWith('ok')).length} assets ready, ${failed} failed`);
if (failed) process.exitCode = 1;
