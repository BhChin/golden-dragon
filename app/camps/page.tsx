import type { Metadata } from "next";
import { StubPage } from "@/components/StubPage";
import { pages } from "@/content/site";

export const metadata: Metadata = { ...pages.camps, alternates: { canonical: "/camps" } };

export default function CampsPage() {
  return <StubPage title={pages.camps.title} />;
}
