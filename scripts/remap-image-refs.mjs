/**
 * Replace every /images/blog|hero/*.webp reference in src with the approved
 * screenshot set (rotating). Sync homepage preload + DEFAULT_OG_IMAGE.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const heroDir = path.join(root, 'public/images/hero');

const masters = fs
  .readdirSync(heroDir)
  .filter((f) => /\.webp$/i.test(f) && !/-\d+\.webp$/i.test(f) && !/-og\.webp$/i.test(f))
  .map((f) => f.replace(/\.webp$/i, ''))
  .sort();

if (masters.length === 0) {
  console.error('No approved hero masters found — run import-supabase-media.mjs first');
  process.exit(1);
}

const mediaLibraryPath = path.join(root, 'src/data/mediaLibrary.ts');
const mediaSrc = fs.readFileSync(mediaLibraryPath, 'utf8');
const alts = new Map();
for (const m of mediaSrc.matchAll(/"id":\s*"([^"]+)"[\s\S]*?"alt":\s*"([^"]+)"/g)) {
  alts.set(m[1], m[2]);
}

const SKIP = new Set(['node_modules', '.git', 'dist', 'seo-audit-reports']);
const EXT = new Set(['.ts', '.astro', '.mjs', '.js', '.md', '.txt']);
const SKIP_FILES = new Set([
  'mediaLibrary.ts',
  'heroGameplayImages.ts',
  'gameplayImages.ts',
  'import-supabase-media.mjs',
  'remap-image-refs.mjs',
]);

const OLD_RE = /\/images\/(?:blog|hero)\/[a-z0-9._-]+\.webp/gi;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (EXT.has(path.extname(entry.name)) && !SKIP_FILES.has(entry.name)) out.push(full);
  }
  return out;
}

let fileCount = 0;
let replaceCount = 0;
let idx = 0;

for (const file of walk(path.join(root, 'src'))) {
  let text = fs.readFileSync(file, 'utf8');
  if (!OLD_RE.test(text)) {
    OLD_RE.lastIndex = 0;
    continue;
  }
  OLD_RE.lastIndex = 0;

  const next = text.replace(OLD_RE, (match) => {
    const id = masters[idx % masters.length];
    idx += 1;
    replaceCount += 1;
    const folder = match.includes('/images/hero/') ? 'hero' : 'blog';
    // Preserve -og / -512 style suffixes when present in the original path.
    const suffixMatch = match.match(/-(og|\d+)\.webp$/i);
    if (suffixMatch) {
      return `/images/${folder}/${id}-${suffixMatch[1]}.webp`;
    }
    return `/images/${folder}/${id}.webp`;
  });

  // When image: '...webp' is followed by imageAlt on nearby lines, refresh alt.
  const withAlts = next.replace(
    /(image:\s*['"`])(\/images\/blog\/([a-z0-9-]+?)(?:-og)?\.webp)(['"`])([\s\S]{0,120}?imageAlt:\s*['"`])([^'"`]*)(['"`])/gi,
    (full, p1, _src, id, p4, p5, _oldAlt, p7) => {
      const alt = alts.get(id) || _oldAlt;
      return `${p1}${_src}${p4}${p5}${alt}${p7}`;
    },
  );

  if (withAlts !== text) {
    fs.writeFileSync(file, withAlts, 'utf8');
    fileCount += 1;
  }
}

const first = masters[0];
const firstAlt = alts.get(first) || 'ROB RUN gameplay screenshot with ESP overlays';

const indexPath = path.join(root, 'src/pages/index.astro');
let indexHtml = fs.readFileSync(indexPath, 'utf8');
indexHtml = indexHtml.replace(
  /href="\/images\/hero\/[^"]+-512\.webp"/,
  `href="/images/hero/${first}-512.webp"`,
);
fs.writeFileSync(indexPath, indexHtml, 'utf8');

const seoPath = path.join(root, 'src/config/seo.ts');
let seo = fs.readFileSync(seoPath, 'utf8');
seo = seo.replace(
  /export const DEFAULT_OG_IMAGE = '[^']+';/,
  `export const DEFAULT_OG_IMAGE = '/images/blog/${first}-og.webp';`,
);
fs.writeFileSync(seoPath, seo, 'utf8');

console.log(`Remapped ${replaceCount} image refs across ${fileCount} files`);
console.log(`Preload + DEFAULT_OG → ${first}`);
console.log(`First alt: ${firstAlt}`);
