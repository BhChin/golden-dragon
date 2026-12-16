"use client";

import { useRef } from "react";
import { Photo } from "@/components/Photo";
import { useLenisRef } from "@/components/SmoothScroll";
import { hero } from "@/content/site";
import { gsap, ScrollTrigger, useScene } from "@/lib/motion";
import { isPreloading, preloaderDone } from "@/lib/preloader";

/** Color tiles that drop in behind the folding photo. `speed` is the drop height in screens. */
const tiles = [
  { speed: 0.9, className: "left-[6vw] top-[18vh] h-[17vw] w-[13vw] rounded-[24px] bg-rose" },
  { speed: 1.6, className: "right-[8vw] top-[13vh] h-[10vw] w-[10vw] rounded-full bg-sun" },
  { speed: 1.2, className: "bottom-[10vh] left-[17vw] h-[11vw] w-[16vw] rounded-[24px] bg-leaf" },
  { speed: 0.7, className: "bottom-[14vh] right-[14vw] h-[16vw] w-[12vw] rounded-[24px] bg-lilac" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const lenisRef = useLenisRef();

  useScene(root, {
    // The headline settles into place once. There is no preloader.
    motion: () => {
      document.documentElement.classList.add("anim");
      document.documentElement.classList.remove("pre");

      const intro = gsap
        .timeline({ paused: true })
        .from("[data-headline-line]", { yPercent: 112, stagger: 0.12, duration: 1, ease: "power4.out" }, 0)
        .from("[data-hero-body]", { opacity: 0, y: 24, duration: 0.8, ease: "power3.out" }, 0.3);

      // Scrolling folds the full-screen photo into a small card behind the second headline. Unlike
      // the other pinned scenes this one runs at every width: it is the only place that headline shows.
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=120%", pin: true, scrub: 0.6 },
        })
        .fromTo("[data-film]", { "--s": 0 }, { "--s": 1, ease: "power1.inOut", duration: 1 }, 0)
        .fromTo(
          "[data-hero-copy]",
          { opacity: 1, yPercent: 0 },
          { opacity: 0, yPercent: -35, ease: "none", duration: 0.28 },
          0,
        )
        .fromTo(
          "[data-tile]",
          {
            y: (i: number) => -window.innerHeight * (tiles[i]?.speed ?? 1),
            rotate: (i: number) => (i % 2 ? 14 : -14),
          },
          { y: 0, rotate: 0, ease: "power1.out", duration: 1 },
          0,
        )
        .fromTo(
          "[data-big-line]",
          // y is explicit so a remount (React dev mode) cannot inherit a leftover pixel offset.
          { y: 0, yPercent: 118 },
          { y: 0, yPercent: 0, stagger: 0.12, ease: "power2.out", duration: 0.45 },
          0.42,
        )
        .to({}, { duration: 0.3 });

      // Always open at the top, and hold the intro until the tab is loaded and visible.
      history.scrollRestoration = "manual";
      ScrollTrigger.clearScrollMemory("manual");
      window.scrollTo(0, 0);

      let live = true;
      let armed = false;
      let started = false;
      const start = () => {
        if (!live || !armed || started || document.hidden) return;
        started = true;
        window.scrollTo(0, 0);
        lenisRef?.current?.scrollTo(0, { immediate: true, force: true });
        ScrollTrigger.update();
        intro.play();
        // Arriving from another page on a section link: go there once the pins are measured.
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target && target !== root.current) {
          ScrollTrigger.refresh();
          window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY);
        }
      };
      const arm = () => {
        armed = true;
        start();
      };
      const whenLoaded = () => void document.fonts.ready.then(arm, arm);

      let fallback = 0;
      if (isPreloading()) {
        // The preloader has already waited for the photo and the fonts.
        void preloaderDone().then(arm);
      } else {
        if (document.readyState === "complete") whenLoaded();
        else window.addEventListener("load", whenLoaded);
        fallback = window.setTimeout(arm, 3000);
      }
      document.addEventListener("visibilitychange", start);

      return () => {
        live = false;
        window.clearTimeout(fallback);
        window.removeEventListener("load", whenLoaded);
        document.removeEventListener("visibilitychange", start);
        history.scrollRestoration = "auto";
      };
    },
  });

  return (
    <header
      ref={root}
      id="top"
      className="relative grid min-h-screen place-items-center overflow-hidden px-[4vw]"
    >
      {tiles.map((tile) => (
        <div key={tile.speed} data-tile className={`absolute z-0 ${tile.className}`} />
      ))}

      {/* The folding scene reveals this, so it stays hidden when motion is off. */}
      <h2
        data-big
        className="invisible relative z-[3] whitespace-nowrap text-center text-[clamp(56px,10.5vw,180px)] anim:visible"
      >
        {hero.reveal.map((line) => (
          <span key={line} className="-mb-[.14em] block overflow-hidden pb-[.14em]">
            <span data-big-line className="block">
              {line}
            </span>
          </span>
        ))}
      </h2>

      <div data-film className="film absolute inset-0 z-[2] overflow-hidden bg-ink">
        <Photo
          photo={hero.photo}
          className="absolute inset-0"
          overlay={
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(43,27,46,.8),rgba(43,27,46,0)_58%)]" />
          }
        />
        <div
          data-hero-copy
          className="absolute bottom-[7vh] left-[5vw] right-[5vw] flex flex-wrap items-end justify-between gap-8 text-paper"
        >
          <h1 data-intro className="text-[clamp(44px,8.2vw,150px)] tracking-[-.045em]">
            {hero.headline.map((line) => (
              <span key={line} className="-mb-[.1em] block overflow-hidden pb-[.1em]">
                <span data-headline-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p data-intro data-hero-body className="max-w-[30ch] text-[17px] font-medium">
            {hero.body}
          </p>
        </div>
        {/* Cream veil that fades in as the card forms, so the headline in front stays readable. */}
        <div className="film-veil pointer-events-none absolute inset-0 bg-paper" />
      </div>
    </header>
  );
}
