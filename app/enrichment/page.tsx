import type { Metadata } from "next";
import { StubPage } from "@/components/StubPage";
import { pages } from "@/content/site";

export const metadata: Metadata = { ...pages.enrichment, alternates: { canonical: "/enrichment" } };

export default function EnrichmentPage() {
  return <StubPage title={pages.enrichment.title} />;
}
