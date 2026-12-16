import type { Metadata } from "next";
import { StubPage } from "@/components/StubPage";
import { pages } from "@/content/site";

export const metadata: Metadata = { ...pages.contact, alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <StubPage title={pages.contact.title} />;
}
