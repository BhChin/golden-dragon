import type { ReactNode } from "react";

const tones = {
  butter: "bg-butter",
  sky: "bg-sky",
  lilac: "bg-lilac-soft",
  coral: "bg-coral",
};

type BlockProps = {
  tone: keyof typeof tones;
  id?: string;
  ariaLabel?: string;
  children: ReactNode;
};

/** A rounded color block, inset from the page edges. */
export function Block({ tone, id, ariaLabel, children }: BlockProps) {
  return (
    // The id stays on the outer element, so anchors land right while the block is still rising.
    <section id={id} aria-label={ariaLabel} className="scroll-mt-[3vh] px-edge">
      <div data-reveal className={`rounded-block px-5 py-[10vh] tablet:px-[4.5vw] ${tones[tone]}`}>
        {children}
      </div>
    </section>
  );
}
