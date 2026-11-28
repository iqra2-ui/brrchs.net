import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const skipDirs = new Set(['node_modules', 'dist', '.git', '.astro', 'terminals', '.seo-audit']);
const exts = new Set(['.ts', '.astro', '.mjs', '.js', '.txt', '.md', '.css', '.json', '.webmanifest']);

function walk(d, acc = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (!skipDirs.has(e.name)) walk(p, acc);
    } else if (exts.has(path.extname(e.name))) acc.push(p);
  }
  return acc;
}

const pairs = [
  [/Loot Trade Radar/g, 'Loot Trade Tracker'],
  [/Opponent radar/g, 'Opponent map'],
  [/opponent radar/g, 'opponent map'],
  [/Trade radar/g, 'Trade tracker'],
  [/trade radar/g, 'trade tracker'],
  [/Radar Awareness Pack/g, 'Map Awareness Pack'],
  [/Radar Hack/g, 'Map Overlay'],
  [/radar hack/g, 'map overlay'],
  [/ROB RUN Radar/g, 'ROB RUN Map Overlay'],
  [/ROB RUN radar/g, 'ROB RUN map overlay'],
  [/Rob Run radar/g, 'Rob Run map overlay'],
  [/2D radar/g, 'map overlay'],
  [/2d radar/g, 'map overlay'],
  [/Full radar suite/g, 'Full map suite'],
  [/full radar suite/g, 'full map suite'],
  [/Full minimap radar suite/g, 'Full minimap overlay suite'],
  [/Map radar overlay/g, 'Map overlay'],
  [/map radar overlay/g, 'map overlay'],
  [/minimap radar/g, 'minimap overlay'],
  [/Minimap radar/g, 'Minimap overlay'],
  [/Radar overlay/g, 'Map overlay'],
  [/radar overlay/g, 'map overlay'],
  [/ESP & radar/g, 'ESP & map overlay'],
  [/ESP and radar/g, 'ESP and map overlay'],
  [/ESP, radar/g, 'ESP, map overlay'],
  [/esp & radar/g, 'esp & map overlay'],
  [/esp and radar/g, 'esp and map overlay'],
  [/Levels & Radar/g, 'Levels & Map'],
  [/Skeletons Radar/g, 'Skeletons Map'],
  [/& Radar/g, '& Map Overlay'],
  [/& radar/g, '& map overlay'],
  [/\/blog\/radar\//g, '/blog/map-overlay/'],
  [/slug: 'radar'/g, "slug: 'map-overlay'"],
  [/slug: "radar"/g, 'slug: "map-overlay"'],
  [/watching the radar/g, 'watching the map overlay'],
  [/The radar/g, 'The map overlay'],
  [/the radar/g, 'the map overlay'],
  [/louder radar/g, 'louder map overlay'],
  [/custom radar/g, 'custom map overlay'],
  [/corner radar/g, 'corner map'],
  [/radar baselines/g, 'map baselines'],
  [/radar ring/g, 'map ring'],
  [/radar view/g, 'map view'],
  [/radar scale/g, 'map scale'],
  [/radar arcs/g, 'map arcs'],
  [/radar sits/g, 'map overlay sits'],
  [/Radar Online/g, 'Map Overlay Online'],
  [/Map Radar/g, 'Map Overlay'],
  [/Radar:/g, 'Map overlay:'],
  [/party_radar/g, 'party_map'],
  [/casual_radar/g, 'casual_map'],
  [/\/images\/blog\/radar-combat/g, '/images/blog/map-overlay-combat'],
  [/\/images\/hero\/radar-combat/g, '/images/hero/map-overlay-combat'],
  [/"radar-combat"/g, '"map-overlay-combat"'],
  [/'radar-combat'/g, "'map-overlay-combat'"],
  [/radar-combat/g, 'map-overlay-combat'],
  // Icon keys before bare word replace
  [/featureRadar/g, 'featureMapOverlay'],
  [/toolkitRadar/g, 'toolkitMapOverlay'],
  [/uavRadar/g, 'uavMapOverlay'],
  [/radarOnline/g, 'mapOverlayOnline'],
  [/espRadar/g, 'espMapOverlay'],
  [/mapRadar/g, 'mapOverlayIcon'],
  [/compareAbilityRadius: Radar/g, 'compareAbilityRadius: MapOverlayIcon'],
  [/radar: Radar,/g, 'mapOverlay: MapOverlayIcon,'],
  [/\| 'radar'/g, "| 'mapOverlay'"],
  [/  Radar,/g, '  Radar as MapOverlayIcon,'],
  [/slug\.includes\('radar'\)/g, "slug.includes('map-overlay')"],
  // Bare leftover words (avoid breaking MapOverlayIcon)
  [/\bradar\b/g, 'map overlay'],
  [/\bRadar\b/g, 'Map overlay'],
];

const files = [...walk(path.join(root, 'src')), ...walk(path.join(root, 'public'))];
let changed = 0;
const leftovers = [];

for (const f of files) {
  let t = fs.readFileSync(f, 'utf8');
  const orig = t;
  for (const [re, rep] of pairs) t = t.replace(re, rep);
  // Fix accidental space in icon string keys from bare replace
  t = t.replace(/'map overlay'/g, "'mapOverlay'");
  t = t.replace(/"map overlay"/g, '"mapOverlay"');
  t = t.replace(/Map overlay as MapOverlayIcon/g, 'Radar as MapOverlayIcon');
  t = t.replace(/map overlay: MapOverlayIcon/g, 'mapOverlay: MapOverlayIcon');
  t = t.replace(/mapOverlayOnline: Map overlay/g, 'mapOverlayOnline: MapOverlayIcon');
  t = t.replace(/uavMapOverlay: Satellite/g, 'uavMapOverlay: Satellite');
  t = t.replace(/featureMapOverlay: Map overlay/g, 'featureMapOverlay: MapOverlayIcon');
  t = t.replace(/toolkitMapOverlay: Map overlay/g, 'toolkitMapOverlay: MapOverlayIcon');
  t = t.replace(/compareAbilityRadius: Map overlay/g, 'compareAbilityRadius: MapOverlayIcon');
  if (t !== orig) {
    fs.writeFileSync(f, t);
    changed++;
  }
  const m = t.match(/radar/gi);
  if (m) {
    const samples = [...new Set(t.match(/[^\n]*radar[^\n]*/gi) || [])].slice(0, 8);
    leftovers.push([m.length, path.relative(root, f), samples]);
  }
}

// Rename image files
function renameRadarImages(dir) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    if (!name.includes('radar-combat') && !name.includes('map-overlay-combat')) {
      // also rename if already partially done
    }
    if (name.includes('radar-combat')) {
      const next = name.replace(/radar-combat/g, 'map-overlay-combat');
      fs.renameSync(path.join(dir, name), path.join(dir, next));
      console.log('renamed', path.join(dir, name), '->', next);
    }
  }
}
renameRadarImages(path.join(root, 'public/images/blog'));
renameRadarImages(path.join(root, 'public/images/hero'));

console.log('files changed', changed);
console.log('leftover files', leftovers.length);
for (const [n, f, samples] of leftovers.sort((a, b) => b[0] - a[0])) {
  console.log(`\n${n} ${f}`);
  for (const s of samples) console.log('  ', s.trim().slice(0, 160));
}
