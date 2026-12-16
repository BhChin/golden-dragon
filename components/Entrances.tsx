"use client";

import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/motion";

/**
 * The one entrance on the page. Everything marked data-reveal fades in and rises once as it
 * enters the viewport. Items sharing a data-reveal-group are staggered. Rendered after every
 * section, so all of them are in the document when it runs.
 */
export function Entrances() {
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const groups = new Map<Element, HTMLElement[]>();
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const group = el.closest("[data-reveal-group]") ?? el;
        groups.set(group, [...(groups.get(group) ?? []), el]);
      });

      groups.forEach((items) => {
        gsap.set(items, { opacity: 0, y: 40 });
        ScrollTrigger.batch(items, {
          start: "top 95%",
          once: true,
          onEnter: (entered) => {
            gsap.to(entered, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.08,
              clearProps: "opacity,transform",
            });
          },
        });
      });
    });
  });
  return null;
}
