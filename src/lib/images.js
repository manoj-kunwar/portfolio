/**
 * Responsive WebP helpers for the static assets in /public/assets.
 * Every project cover ships at 640w / 960w / 1200w; the hero portrait at 320w / 600w / 941w.
 */
export function coverSrcSet(cover) {
  const base = cover.replace(/\.webp$/, "");
  return `${base}-640.webp 640w, ${base}-960.webp 960w, ${cover} 1200w`;
}

export const profileSrcSet =
  "/assets/manoj-profile-320.webp 320w, /assets/manoj-profile.webp 600w, /assets/manoj-profile-941.webp 941w";
