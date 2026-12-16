"use client";

import { Fragment, useRef } from "react";
import { statement } from "@/content/site";
import { gsap, useScene } from "@/lib/motion";

export function Statement() {
  const root = useRef<HTMLElement>(null);

  useScene(root, {
    // Words go from 26% ink to full ink, one by one.
    pinned: () => {
      gsap.fromTo(
        "[data-word]",
        { color: "rgba(43,27,46,.26)" },
        {
          color: "#2B1B2E",
          duration: 0.36,
          stagger: 0.1,
          ease: "sine.inOut",
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", pin: true, scrub: 0.5 },
        },
      );
    },
  });

  return (
    <section
      ref={root}
      aria-label={statement.ariaLabel}
      className="grid grid-cols-[minmax(0,1fr)] gap-[4vw] px-[6vw] pb-[16vh] pt-[18vh] wide:grid-cols-[minmax(0,1fr)_minmax(0,5fr)] anim:min-h-screen anim:content-center anim:pb-[8vh] anim:pt-[8vh]"
    >
      <p className="font-display text-[clamp(32px,4.7vw,86px)] font-normal leading-[1.03] tracking-[-.045em] wide:col-start-2 wide:whitespace-nowrap">
        {statement.lines.map((line) => (
          <Fragment key={line}>
            <span className="-mb-[.14em] block overflow-hidden pb-[.14em]">
              {line.split(" ").map((word, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span data-word>{word}</span>
                </Fragment>
              ))}
            </span>{" "}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
