import type { Metadata } from "next";
import { Entrances } from "@/components/Entrances";
import { Preloader } from "@/components/Preloader";
import { Afternoon } from "@/components/sections/Afternoon";
import { Classes } from "@/components/sections/Classes";
import { FullPhoto } from "@/components/sections/FullPhoto";
import { Hero } from "@/components/sections/Hero";
import { MeasureScenes } from "@/components/sections/MeasureScenes";
import { Numbers } from "@/components/sections/Numbers";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { Programs } from "@/components/sections/Programs";
import { Statement } from "@/components/sections/Statement";
import { Visit } from "@/components/sections/Visit";
import { homeMeta } from "@/content/site";
import { localBusiness } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: { absolute: homeMeta.title },
  description: homeMeta.description,
  alternates: { canonical: "/" },
};

/** The hero and statement are pinned; everything after them is plain blocks with one shared entrance. */
export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
      />
      <Preloader />
      <Hero />
      <Statement />
      <div className="flex flex-col gap-[6vh] pb-edge">
        <FullPhoto />
        <Afternoon />
        <Numbers />
        <Programs />
        <Classes />
        <PhotoBand />
        <Visit />
      </div>
      <Entrances />
      <MeasureScenes />
    </main>
  );
}
