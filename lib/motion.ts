"use client";

import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };

export const MOTION = "(prefers-reduced-motion: no-preference)";
/** The statement pins from this width up. The hero pins at every width. */
export const PINNED = `(min-width: 801px) and ${MOTION}`;

type Scene = () => void | (() => void);

/**
 * Scoped animations for one section. `motion` runs at every width, `pinned` from 801px up.
 * Neither runs under prefers-reduced-motion. Everything is reverted on unmount or when the
 * media query stops matching.
 */
export function useScene(
  scope: RefObject<HTMLElement>,
  { motion, pinned }: { motion?: Scene; pinned?: Scene },
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      if (motion) mm.add(MOTION, () => motion());
      if (pinned) mm.add(PINNED, () => pinned());
    },
    { scope },
  );
}

/**
 * Puts triggers in document order, then measures. A pin adds scroll distance to everything
 * after it, so ScrollTrigger has to measure them top to bottom.
 */
export function refreshInPageOrder() {
  ScrollTrigger.sort((a: ScrollTrigger, b: ScrollTrigger) => {
    const x = a.trigger;
    const y = b.trigger;
    if (!x || !y) return x ? 1 : y ? -1 : 0;
    if (x === y) return 0;
    return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
  ScrollTrigger.refresh();
}
