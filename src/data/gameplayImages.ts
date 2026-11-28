import { mediaLibrary, mediaById, type MediaAsset } from './mediaLibrary';

/** Rob Run Cheats gameplay screenshots — every entry includes alt text. */

export interface GameplayImage {
  id: string;
  src: string;
  /** Blog cover / card path (same asset under /images/blog). */
  blogSrc: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.blogSrc,
    blogSrc: asset.blogSrc,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Stable keys used by product galleries — mapped onto the approved screenshot set. */
export const gameplayImages = {
  espMapOverlay: fromMedia(mediaById('rob3-combat')),
  vehicleEsp: fromMedia(mediaById('vehicle-chase')),
  combatOverlay: fromMedia(mediaById('aim-assist-close')),
  aimbotFov: fromMedia(mediaById('robrun-overlay-1')),
  airEsp: fromMedia(mediaById('heist-interior')),
  groundEsp: fromMedia(mediaById('underground-police-garage')),
  mapOverlayIcon: fromMedia(mediaById('map-overlay-combat')),
  hackResults: fromMedia(mediaById('plaza-firefight')),
  menuVisuals: fromMedia(mediaById('menu-panel')),
  menuWorld: fromMedia(mediaById('rob2-loot')),
  menuAimbot: fromMedia(mediaById('neryz-fight-b')),
  menuMisc: fromMedia(mediaById('showcase-street-fight')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

/** Flat list for cycling blog covers. */
export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = mediaLibrary.map((m) => m.blogSrc);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  mediaLibrary.map((m) => [m.blogSrc, m.alt]),
);
