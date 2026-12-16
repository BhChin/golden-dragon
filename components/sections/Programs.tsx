import { Photo } from "@/components/Photo";
import { programs, type Program } from "@/content/site";

const surfaces: Record<Program["surface"], string> = {
  tangerine: "bg-tangerine",
  sun: "bg-sun",
  sage: "bg-sage",
  lilac: "bg-lilac-soft",
};

export function Programs() {
  return (
    <section id="programs" aria-label={programs.ariaLabel} className="scroll-mt-[3vh] px-edge">
      <div data-reveal-group className="grid gap-4 tablet:grid-cols-2 tablet:gap-edge desk:grid-cols-4">
        {programs.cards.map((card) => (
          <article
            key={card.title}
            data-reveal
            className={`flex flex-col rounded-block p-3 ${surfaces[card.surface]}`}
          >
            <Photo photo={card.photo} className="relative aspect-[4/3] w-full rounded-photo" />
            <div className="flex flex-1 flex-col items-start px-3 pb-4 pt-6">
              <h3 className="mb-3 text-[clamp(28px,2.3vw,42px)]">{card.title}</h3>
              <p className="mb-6">{card.body}</p>
              <small className="mt-auto block text-[14px] font-semibold">{card.note}</small>
              <a
                href={card.link.href}
                className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-[6px]"
              >
                {card.link.label}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
