import { mediaLibrary } from './mediaLibrary';

/** Homepage hero gameplay slides — approved screenshots only. */
export const heroGameplayImages = mediaLibrary.map((img) => ({
  src: img.src,
  alt: img.alt,
  caption: img.caption,
  captionDesc: img.captionDesc,
}));
