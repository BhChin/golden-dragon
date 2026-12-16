/**
 * The boot script (lib/motion-boot.ts) puts this class on <html> before first paint when the
 * preloader should play. CSS shows the overlay and locks scrolling for as long as it is there.
 */
const PLAYING = "preload";
const DONE = "preloader:done";

/** Set once the preloader has played, so it is skipped for the rest of the session. */
export const SEEN_KEY = "preloader-seen";

export const isPreloading = () => document.documentElement.classList.contains(PLAYING);

/** Hides the overlay and unlocks the page. */
export function releasePreloader() {
  document.documentElement.classList.remove(PLAYING);
}

export function announcePreloaderDone() {
  window.dispatchEvent(new Event(DONE));
}

/** Resolves when the overlay is gone and the page has been measured. */
export const preloaderDone = () =>
  new Promise<void>((resolve) => window.addEventListener(DONE, () => resolve(), { once: true }));
