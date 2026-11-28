/**
 * Download the approved ROB RUN screenshot set, wipe old hero/blog gameplay
 * assets, write clean WebP masters, then optimize width variants.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const heroDir = path.join(root, 'public', 'images', 'hero');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];

/** Approved public media — short local basenames + SEO alt text. */
const MEDIA = [
  {
    id: 'showcase-street-fight',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/0e8cac87-34a2-43c4-86a8-b81d9b69148b/1795516772083-zyg5rc-i-showcased-the-best-rob-run-cheats-in-2026-2-12-screenshot.webp',
    alt: 'ROB RUN street fight with ESP boxes and aim assist on rival players near parked cars',
    caption: 'Street ESP',
    captionDesc: 'Player boxes and soft aim in Open World',
  },
  {
    id: 'showcase-night-overlay',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/0e8cac87-34a2-43c4-86a8-b81d9b69148b/1795516747312-dk2hjs-i-showcased-the-best-rob-run-cheats-in-2026-1-57-screenshot.webp',
    alt: 'ROB RUN nighttime gameplay with ESP overlays marking opponents through buildings',
    caption: 'Night overlays',
    captionDesc: 'Through-wall ESP after dark',
  },
  {
    id: 'underground-police-garage',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/17b9a1bf-b085-4c30-aa99-c77f87181cc5/1795459007982-2q6yzr-underground-police-garage-showdown.webp',
    alt: 'ROB RUN underground police garage showdown with ESP boxes on cops and vehicles',
    caption: 'Garage showdown',
    captionDesc: 'Police ESP in an underground garage',
  },
  {
    id: 'suburban-showdown',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/17b9a1bf-b085-4c30-aa99-c77f87181cc5/1795458977787-urt8n2-suburban-showdown-under-bright-skies.webp',
    alt: 'ROB RUN suburban showdown under bright skies with player ESP and distance tags',
    caption: 'Suburban PvP',
    captionDesc: 'Daytime ESP in residential streets',
  },
  {
    id: 'aim-assist-close',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936128118-6stylp-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-0m17s.webp',
    alt: 'ROB RUN close-range aim assist locking a target with ESP skeleton outlines',
    caption: 'Close aim',
    captionDesc: 'Soft aim FOV on a nearby rival',
  },
  {
    id: 'esp-rooftop',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936116400-77la9m-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-0m27s.webp',
    alt: 'ROB RUN rooftop view with ESP highlighting players and loot across the block',
    caption: 'Rooftop ESP',
    captionDesc: 'High-angle player and loot tags',
  },
  {
    id: 'heist-interior',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936108536-rwgy3f-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-0m32s.webp',
    alt: 'ROB RUN heist interior with wallhack boxes on robbers and cash objective markers',
    caption: 'Heist interior',
    captionDesc: 'Indoor wallhack during a store job',
  },
  {
    id: 'vehicle-chase',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936100120-8av7r5-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-0m47s.webp',
    alt: 'ROB RUN vehicle chase with ESP on police cars and drivers along a city road',
    caption: 'Vehicle chase',
    captionDesc: 'Car and driver ESP in a pursuit',
  },
  {
    id: 'alley-fight',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936084646-m0oh8k-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-0m51s.webp',
    alt: 'ROB RUN alley fight with ESP boxes and soft aim markers between buildings',
    caption: 'Alley fight',
    captionDesc: 'Tight-space ESP and aim assist',
  },
  {
    id: 'plaza-firefight',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936068169-qf90mx-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-1m06s.webp',
    alt: 'ROB RUN plaza firefight with multiple ESP boxes and distance readouts on rivals',
    caption: 'Plaza fight',
    captionDesc: 'Multi-target ESP in open plaza',
  },
  {
    id: 'radar-combat',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936058798-pa5aae-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-1m12s.webp',
    alt: 'ROB RUN combat scene with custom radar and ESP player tags during a shootout',
    caption: 'Radar combat',
    captionDesc: 'Radar plus ESP mid-fight',
  },
  {
    id: 'long-range-esp',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/f8fb1df6-697d-4d9b-b239-91326d061bf8/1794936053357-vqa855-v-ri-kurunczi-niki-these-rob-run-cheats-are-insane-wc2co9dwgeu-1058x595-1m22s.webp',
    alt: 'ROB RUN long-range ESP tracking distant players across an open street',
    caption: 'Long-range ESP',
    captionDesc: 'Distance tags across the block',
  },
  {
    id: 'robrun-overlay-2',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1794652114913-sl5fx4-robrun-img2.webp',
    alt: 'ROB RUN ESP overlay highlighting players and items in a sunny Open World street',
    caption: 'Open World ESP',
    captionDesc: 'Player and item overlays outdoors',
  },
  {
    id: 'robrun-overlay-1',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1794652081317-tv0k4n-robrun-img.webp',
    alt: 'ROB RUN gameplay screenshot with ESP boxes and soft aim circle on a target',
    caption: 'Soft aim live',
    captionDesc: 'Aim assist circle with ESP',
  },
  {
    id: 'rob3-combat',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1794586166042-kyijzb-rob3.webp',
    alt: 'ROB RUN combat screenshot showing ESP skeletons and weapon tags on nearby players',
    caption: 'Skeleton ESP',
    captionDesc: 'Bone overlays in a gunfight',
  },
  {
    id: 'rob2-loot',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1794586145548-9ks9ea-rob2.webp',
    alt: 'ROB RUN loot and player ESP labels visible through walls in a city block',
    caption: 'Loot + players',
    captionDesc: 'Through-wall loot and player tags',
  },
  {
    id: 'rob1-menu',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4/1794586121785-56w4nn-rob1.webp',
    alt: 'ROB RUN hack overlay active with ESP boxes framing players during daytime Free Roam',
    caption: 'Free Roam ESP',
    captionDesc: 'Daytime Free Roam awareness suite',
  },
  {
    id: 'neryz-fight-a',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/a0f5bd09-1a27-4419-abd8-b568665f8a40/1794517330812-w1i7jp-neryz-rob-run-cheats-trying-out-the-most-insane-rob-run-cheat-is-it-worth-it-ffu.webp',
    alt: 'ROB RUN intense PvP fight with ESP and aim assist tracking multiple opponents',
    caption: 'PvP pressure',
    captionDesc: 'Multi-opponent ESP mid-fight',
  },
  {
    id: 'neryz-fight-b',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/a0f5bd09-1a27-4419-abd8-b568665f8a40/1794517311651-qos8ff-neryz-rob-run-cheats-trying-out-the-most-insane-rob-run-cheat-is-it-worth-it-ffu.webp',
    alt: 'ROB RUN mid-range gunfight with ESP health tags and soft aim assisting tracking',
    caption: 'Mid-range aim',
    captionDesc: 'Health tags with soft aim tracking',
  },
  {
    id: 'neryz-fight-c',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/a0f5bd09-1a27-4419-abd8-b568665f8a40/1794517290334-1gs3l9-neryz-rob-run-cheats-trying-out-the-most-insane-rob-run-cheat-is-it-worth-it-ffu.webp',
    alt: 'ROB RUN outdoor shootout with ESP boxes on rivals near vehicles and storefronts',
    caption: 'Street shootout',
    captionDesc: 'ESP around cars and storefronts',
  },
  {
    id: 'menu-panel',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/rob-run/02ab714e-de37-423b-81f2-afd7f7fd8d28/1794486558855-gfdg64-1.webp',
    alt: 'ROB RUN hack menu panel with ESP and aim modules toggled beside live gameplay',
    caption: 'Hack menu',
    captionDesc: 'Module toggles over live ROB RUN',
  },
];

function wipeGameplayDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const name of fs.readdirSync(dir)) {
    // Keep folder; remove previous gameplay assets (PNG/WebP masters + variants)
    if (/\.(png|jpe?g|webp)$/i.test(name)) {
      fs.unlinkSync(path.join(dir, name));
    }
  }
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${res.status}: ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function writeMasterAndVariants(dir, id, buffer) {
  const master = path.join(dir, `${id}.webp`);
  await sharp(buffer).webp({ quality: 82, effort: 6 }).toFile(master);

  const og = path.join(dir, `${id}-og.webp`);
  await sharp(buffer)
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .webp({ quality: 78, effort: 6 })
    .toFile(og);

  for (const width of widths) {
    const out = path.join(dir, `${id}-${width}.webp`);
    await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 68, effort: 6, smartSubsample: true })
      .toFile(out);
  }
}

wipeGameplayDir(heroDir);
wipeGameplayDir(blogDir);

const catalog = [];
for (const item of MEDIA) {
  process.stdout.write(`Fetching ${item.id}… `);
  const buf = await download(item.url);
  await writeMasterAndVariants(heroDir, item.id, buf);
  await writeMasterAndVariants(blogDir, item.id, buf);
  catalog.push({
    id: item.id,
    src: `/images/hero/${item.id}.webp`,
    blogSrc: `/images/blog/${item.id}.webp`,
    alt: item.alt,
    caption: item.caption,
    captionDesc: item.captionDesc,
  });
  console.log('ok');
}

const catalogPath = path.join(root, 'src', 'data', 'mediaLibrary.ts');
const catalogTs = `/** Approved ROB RUN gameplay screenshots (Supabase import). */
export const mediaLibrary = ${JSON.stringify(catalog, null, 2)} as const;

export type MediaAsset = (typeof mediaLibrary)[number];

export function mediaById(id: string): MediaAsset {
  const hit = mediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(\`Unknown media id: \${id}\`);
  return hit;
}

/** Rotate blog/product cover images across the approved set. */
export function mediaForIndex(index: number): MediaAsset {
  return mediaLibrary[Math.abs(index) % mediaLibrary.length];
}
`;
fs.writeFileSync(catalogPath, catalogTs, 'utf8');

const heroTs = `import { mediaLibrary } from './mediaLibrary';

/** Homepage hero gameplay slides — approved screenshots only. */
export const heroGameplayImages = mediaLibrary.map((img) => ({
  src: img.src,
  alt: img.alt,
  caption: img.caption,
  captionDesc: img.captionDesc,
}));
`;
fs.writeFileSync(path.join(root, 'src', 'data', 'heroGameplayImages.ts'), heroTs, 'utf8');

console.log(`Imported ${catalog.length} images into hero/ + blog/ and wrote mediaLibrary.ts`);
