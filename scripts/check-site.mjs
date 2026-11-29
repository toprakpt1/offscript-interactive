#!/usr/bin/env node
/**
 * Static checks over the built site.
 * Verifies internal links, unique metadata, heading structure, image attributes
 * and JSON-LD validity. Run after `npm run build`:
 *
 *   node scripts/check-site.mjs dist
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve(process.argv[2] ?? 'dist');
const SITE = 'https://offscript-interactive.netlify.app';

const problems = [];
const warnings = [];
const fail = (file, message) => problems.push(`${file}: ${message}`);
const warn = (file, message) => warnings.push(`${file}: ${message}`);

async function walk(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, out);
    else out.push(full);
  }
  return out;
}

const exists = async (file) => {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
};

const files = await walk(DIST);
const pages = files.filter((f) => f.endsWith('.html'));
const titles = new Map();
const descriptions = new Map();

const toUrlPath = (file) => {
  const rel = path.relative(DIST, file).split(path.sep).join('/');
  return '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '');
};

async function resolveInternal(raw, fromFile) {
  const clean = raw.split('#')[0].split('?')[0];
  if (!clean) return { ok: true };
  if (!clean.startsWith('/')) return { ok: true, relative: true };

  const candidates = [];
  if (clean.endsWith('/')) candidates.push(path.join(DIST, clean, 'index.html'));
  else {
    candidates.push(path.join(DIST, clean));
    candidates.push(path.join(DIST, `${clean}.html`));
    candidates.push(path.join(DIST, clean, 'index.html'));
  }

  for (const candidate of candidates) {
    if (await exists(candidate)) {
      const info = await stat(candidate);
      if (info.isFile()) return { ok: true };
    }
  }

  return { ok: false, tried: candidates.map((c) => path.relative(DIST, c)) };
}

for (const file of pages) {
  const rel = path.relative(DIST, file);
  const html = await readFile(file, 'utf8');

  // --- title / description ---
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title) fail(rel, 'missing <title>');
  else {
    if (titles.has(title)) fail(rel, `duplicate <title> with ${titles.get(title)}`);
    titles.set(title, rel);
    if (title.length > 65) warn(rel, `title is ${title.length} chars`);
  }

  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!desc) fail(rel, 'missing meta description');
  else {
    if (descriptions.has(desc)) fail(rel, `duplicate description with ${descriptions.get(desc)}`);
    descriptions.set(desc, rel);
    if (desc.length < 70 || desc.length > 170) warn(rel, `description is ${desc.length} chars`);
  }

  // --- canonical ---
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const noindexPage = /name="robots" content="noindex/.test(html);
  const expected = SITE + toUrlPath(file);
  if (noindexPage) {
    // noindex pages (404) do not need a canonical
  } else if (!canonical) fail(rel, 'missing canonical');
  else if (canonical !== expected) fail(rel, `canonical ${canonical} !== ${expected}`);

  // --- social metadata ---
  for (const property of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']) {
    if (!html.includes(`property="${property}"`)) fail(rel, `missing ${property}`);
  }
  for (const name of ['twitter:card', 'twitter:title', 'twitter:image']) {
    if (!html.includes(`name="${name}"`)) fail(rel, `missing ${name}`);
  }

  if (!/<html lang="en"/.test(html)) fail(rel, 'html lang is not "en"');

  // --- headings ---
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(rel, `${h1s.length} <h1> elements (expected 1)`);

  // --- images ---
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(tag)) fail(rel, `img without alt: ${tag.slice(0, 120)}`);
    if (!/\swidth="/.test(tag) || !/\sheight="/.test(tag))
      fail(rel, `img without width/height: ${tag.slice(0, 120)}`);
  }

  // --- internal links ---
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(href)) continue;
    const result = await resolveInternal(href, file);
    if (result.relative) warn(rel, `relative url "${href}"`);
    if (!result.ok) fail(rel, `broken internal link "${href}"`);
  }

  // --- json-ld ---
  const blocks = html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  );
  let ldCount = 0;
  for (const [, body] of blocks) {
    ldCount++;
    try {
      const data = JSON.parse(body);
      if (!data['@context']) fail(rel, 'JSON-LD block without @context');
      if (!data['@type']) fail(rel, 'JSON-LD block without @type');
    } catch (err) {
      fail(rel, `invalid JSON-LD: ${err.message}`);
    }
  }

  // --- duplicate ids ---
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) fail(rel, `duplicate ids: ${[...new Set(dupes)].join(', ')}`);

  if (ldCount === 0 && !rel.includes('404')) warn(rel, 'no JSON-LD');
}

// --- sitemap coverage ---
const sitemapFile = path.join(DIST, 'sitemap-0.xml');
if (await exists(sitemapFile)) {
  const xml = await readFile(sitemapFile, 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const file of pages) {
    const rel = path.relative(DIST, file);
    if (rel.startsWith('404')) continue;
    const url = SITE + toUrlPath(file);
    if (!urls.includes(url)) fail(rel, 'missing from sitemap');
  }
  for (const url of urls) {
    if (!url.startsWith(SITE)) fail('sitemap', `foreign url ${url}`);
  }
} else {
  fail('sitemap', 'sitemap-0.xml not found');
}

const robots = path.join(DIST, 'robots.txt');
if (await exists(robots)) {
  const text = await readFile(robots, 'utf8');
  if (!text.includes('Sitemap:')) fail('robots.txt', 'no Sitemap directive');
} else {
  fail('robots.txt', 'missing');
}

console.log(`Checked ${pages.length} pages\n`);
if (warnings.length) {
  console.log(`Warnings (${warnings.length})`);
  for (const w of warnings) console.log(`  ~ ${w}`);
  console.log('');
}
if (problems.length) {
  console.log(`Problems (${problems.length})`);
  for (const p of problems) console.log(`  x ${p}`);
  process.exitCode = 1;
} else {
  console.log('All static checks passed.');
}
