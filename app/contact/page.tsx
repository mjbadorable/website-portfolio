import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Contact } from "@/components/Contact";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description:
    "Get in touch about full-stack software development, university-scale educational technology systems, or AI automation workflows.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageTitle label="[ Contact ]">Contact.</PageTitle>
      <Contact />
    </>
  );
}
