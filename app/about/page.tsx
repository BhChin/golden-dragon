import type { Metadata } from "next";
import { StubPage } from "@/components/StubPage";
import { pages } from "@/content/site";

export const metadata: Metadata = { ...pages.about, alternates: { canonical: "/about" } };

export default function AboutPage() {
  return <StubPage title={pages.about.title} />;
}
