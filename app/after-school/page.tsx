import type { Metadata } from "next";
import { StubPage } from "@/components/StubPage";
import { pages } from "@/content/site";

export const metadata: Metadata = { ...pages.afterSchool, alternates: { canonical: "/after-school" } };

export default function AfterSchoolPage() {
  return <StubPage title={pages.afterSchool.title} />;
}
