"use client";

import { gsap, MOTION, PINNED, refreshInPageOrder, useGSAP } from "@/lib/motion";

/**
 * Rendered after every section, so its effect runs once all their triggers exist. Measures them
 * in page order on mount, again after fonts load, and whenever the pinned layout switches.
 */
export function MeasureScenes() {
  useGSAP(() => {
    gsap.matchMedia().add({ motion: MOTION, pinned: PINNED }, () => {
      let live = true;
      refreshInPageOrder();
      void document.fonts.ready.then(() => live && refreshInPageOrder());
      return () => {
        live = false;
      };
    });
  });
  return null;
}
