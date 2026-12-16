import { Block } from "@/components/Block";
import { Photo } from "@/components/Photo";
import { afternoon } from "@/content/site";

export function Afternoon() {
  return (
    <Block tone="butter" id="afternoon">
      <h2 className="mb-[6vh] text-[clamp(34px,4.4vw,80px)]">{afternoon.title}</h2>
      <div data-reveal-group className="grid gap-4 tablet:grid-cols-2 tablet:gap-edge">
        {afternoon.parts.map((part) => (
          <article key={part.title} data-reveal className="rounded-block bg-paper/60 p-3">
            <Photo photo={part.photo} className="relative aspect-[4/3] rounded-photo" />
            <div className="px-3 pb-5 pt-6">
              <h3 className="mb-3 text-[clamp(26px,2.4vw,42px)]">{part.title}</h3>
              <p className="max-w-[48ch] text-[clamp(16px,1.15vw,19px)]">{part.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Block>
  );
}
