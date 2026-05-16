/**
 * Image resolver — maps a slot name to its real file URL.
 * Drop a file into src/images/<folder>/ and it is picked up automatically;
 * a missing file simply returns undefined (the <Img> shows a placeholder).
 */
const modules = import.meta.glob('../images/**/*.{png,jpg,jpeg,webp,avif,gif,svg,mp4,webm,mov}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const lookup: Record<string, string> = {};
for (const path in modules) {
  // ../images/products/glow-70mg.webp  ->  products/glow-70mg
  const m = path.match(/\.\.\/images\/(.+)\.[^.]+$/);
  if (m) lookup[m[1].toLowerCase()] = modules[path];
}

const VIDEO_RE = /\.(mp4|webm|mov)$/i;

/** Resolve `folder/name` to its URL, or undefined if absent. */
export function img(slot: string): string | undefined {
  return lookup[slot.toLowerCase()];
}

/** True when the resolved file is a video. */
export function isVideo(url?: string): boolean {
  return !!url && VIDEO_RE.test(url);
}

/** All resolved slot keys (debug / fallbacks). */
export const imageSlots = Object.keys(lookup);
