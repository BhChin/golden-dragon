import type { Metadata } from "next";
import { StubPage } from "@/components/StubPage";
import { pages } from "@/content/site";

export const metadata: Metadata = { ...pages.martialArts, alternates: { canonical: "/martial-arts" } };

export default function MartialArtsPage() {
  return <StubPage title={pages.martialArts.title} />;
}
