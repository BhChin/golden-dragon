"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { nav } from "@/content/site";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/motion";

export function Nav() {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => setHidden(self.direction === 1 && self.scroll() > 300),
        });
        return () => setHidden(false);
      });
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <nav
      aria-label={nav.label}
      className={`fixed left-1/2 top-[18px] z-50 flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-7 rounded-full bg-paper/[.82] py-[10px] pl-6 pr-3 shadow-[0_1px_0_rgba(43,27,46,.08),0_12px_40px_rgba(43,27,46,.08)] backdrop-blur-[14px] transition-transform duration-[450ms] ease-settle focus-within:translate-y-0 ${
        hidden ? "-translate-y-[140%]" : ""
      }`}
    >
      <Link
        href={nav.brand.href}
        className="whitespace-nowrap font-display text-[19px] font-semibold tracking-[-.02em] no-underline"
      >
        {nav.brand.label}
      </Link>
      <ul className="hidden gap-[22px] text-[15px] font-medium nav:flex">
        {nav.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="block py-3 no-underline underline-offset-[5px] hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <ButtonLink link={nav.cta} size="sm" />
    </nav>
  );
}
