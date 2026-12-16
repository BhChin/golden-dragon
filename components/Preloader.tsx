"use client";

import { useRef } from "react";
import { getImageProps } from "next/image";
import { useLenisRef } from "@/components/SmoothScroll";
import { preloader } from "@/content/site";
import { gsap, MOTION, refreshInPageOrder, useGSAP } from "@/lib/motion";
import { announcePreloaderDone, isPreloading, releasePreloader, SEEN_KEY } from "@/lib/preloader";

const { photos, frame, timing } = preloader;
const heroIndex = photos.length - 1;

/**
 * Builds a plain <img> with the same candidates next/image would offer. For the hero photo that
 * means the browser picks the very file the hero uses, so the last frame matches it exactly.
 */
function createPhoto({ src = "", sizes, position }: (typeof photos)[number]) {
  const { props } = getImageProps({ src, alt: "", fill: true, sizes });
  const img = new Image();
  img.alt = "";
  img.decoding = "async";
  img.className = "absolute inset-0 h-full w-full object-cover";
  img.style.objectPosition = position ?? "center";
  img.style.visibility = "hidden";
  img.sizes = props.sizes ?? "";
  img.srcset = props.srcSet ?? "";
  img.src = props.src;
  return img;
}

const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, ms)));

const tabVisible = () =>
  new Promise<void>((resolve) => {
    const check = () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", check);
      resolve();
    };
    document.addEventListener("visibilitychange", check);
    check();
  });

/**
 * Photo preloader for the first homepage load of a session. Hidden by default in CSS; the boot
 * script reveals it before first paint. It hands off to the hero, whose intro waits for it.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisRef();
  const mounted = useRef(false);

  useGSAP(
    () => {
      const overlay = root.current;
      const box = overlay?.querySelector<HTMLElement>("[data-preloader-frame]");
      const holder = overlay?.querySelector<HTMLElement>("[data-preloader-photos]");
      if (!overlay || !box || !holder || !isPreloading()) return;

      gsap.matchMedia().add(MOTION, () => {
        let live = true;
        mounted.current = true;
        // Loading starts straight away, even in a background tab.
        const images = photos.map(createPhoto);
        const loaded = new Set<number>();
        const decoded = images.map((img, i) =>
          img.decode().then(
            () => void loaded.add(i),
            () => undefined,
          ),
        );
        holder.replaceChildren(...images);

        const unlock = () => {
          releasePreloader();
          holder.replaceChildren();
          lenisRef?.current?.start();
        };

        const finish = () => {
          if (!live) return;
          live = false;
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch {
            // Storage is blocked: nothing to remember.
          }
          unlock();
          window.scrollTo(0, 0);
          lenisRef?.current?.scrollTo(0, { immediate: true, force: true });
          refreshInPageOrder();
          announcePreloaderDone();
          // Looked up here because selector text is scoped to the overlay.
          gsap.fromTo(
            document.querySelector("nav"),
            { opacity: 0 },
            { opacity: 1, duration: 0.6, ease: "power2.out", clearProps: "opacity" },
          );
        };

        // A hard cut to photo i, one frame size up. A photo that failed to load is skipped.
        const cutTo = (i: number) => {
          const steps = window.matchMedia(frame.wideQuery).matches ? frame.wide : frame.narrow;
          box.style.setProperty("--w", `${steps[Math.min(i, steps.length - 1)]}vw`);
          if (!loaded.has(i)) return;
          images.forEach((img, k) => (img.style.visibility = k === i ? "visible" : "hidden"));
        };

        const tl = gsap.timeline({ paused: true, onComplete: finish });
        photos.forEach((_, i) => {
          if (i > 0) tl.call(cutTo, [i], i * timing.cut);
        });
        tl.addLabel("open", photos.length * timing.cut);
        tl.call(
          () => {
            // Without the hero photo there is nothing to open into, so the cream just lifts.
            if (loaded.has(heroIndex)) return;
            tl.pause();
            gsap.to(overlay, { opacity: 0, duration: 0.4, onComplete: finish, clearProps: "opacity" });
          },
          undefined,
          "open",
        );
        tl.fromTo(
          box,
          { "--open": 0 },
          { "--open": 1, duration: timing.open, ease: "power3.inOut" },
          "open+=0.001",
        );

        const run = async () => {
          const openedHidden = document.visibilityState !== "visible";
          await tabVisible();
          lenisRef?.current?.stop();
          // The cream screen has been up since the page opened, or since the tab was first seen.
          const shownAt = openedHidden ? performance.now() : 0;
          const shownFor = () => performance.now() - shownAt;

          const ready = await Promise.race([
            Promise.all([...decoded, document.fonts.ready]).then(() => true),
            pause(timing.giveUpAfter * 1000 - shownFor()).then(() => false),
          ]);
          if (!live) return;

          const from = ready ? 0 : tl.labels.open ?? 0;
          await pause(timing.minimum * 1000 - shownFor() - (tl.duration() - from) * 1000);
          if (!live) return;
          cutTo(ready ? 0 : heroIndex);
          tl.play(from);
        };
        run().catch(finish);

        return () => {
          live = false;
          mounted.current = false;
          // React's dev mode remounts at once; only a real unmount should unlock the page.
          queueMicrotask(() => {
            if (mounted.current || !isPreloading()) return;
            unlock();
            announcePreloaderDone();
          });
        };
      });
    },
    { scope: root, dependencies: [] },
  );

  return (
    <div ref={root} aria-hidden="true" className="preloader fixed inset-0 z-[60] overflow-hidden bg-paper">
      <div data-preloader-frame className="preloader-frame">
        <div data-preloader-photos />
        {/* The hero photo's own gradient, faded in as the frame opens. */}
        <div className="preloader-shade absolute inset-0 bg-[linear-gradient(to_top,rgba(43,27,46,.8),rgba(43,27,46,0)_58%)]" />
      </div>
    </div>
  );
}
