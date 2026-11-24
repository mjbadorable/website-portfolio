import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CertificationsGrid } from "@/components/CertificationsGrid";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = pageMeta({
  title: "Certifications",
  description:
    "Verifiable credentials across AI, cloud systems, software engineering, and educational technology.",
  path: "/certifications",
});

export default function CertificationsPage() {
  return (
    <>
      <PageTitle label="[ Credentials ]">Certifications.</PageTitle>
      <CertificationsGrid />
    </>
  );
}
