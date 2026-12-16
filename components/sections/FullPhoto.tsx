import { Lines } from "@/components/Lines";
import { Photo } from "@/components/Photo";
import { fullPhoto } from "@/content/site";

export function FullPhoto() {
  return (
    <section aria-label={fullPhoto.ariaLabel} className="px-edge">
      <div data-reveal className="relative h-[80vh]">
        <Photo
          photo={fullPhoto.photo}
          className="absolute inset-0 rounded-frame"
          overlay={
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(43,27,46,.9),rgba(43,27,46,.55)_38%,rgba(43,27,46,0)_78%)]" />
          }
        />
        <h2 className="absolute inset-x-5 bottom-[6vh] text-[clamp(36px,5.8vw,104px)] text-paper tablet:inset-x-[4.5vw]">
          <Lines lines={fullPhoto.title} />
        </h2>
      </div>
    </section>
  );
}
