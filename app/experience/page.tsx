import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { PageTitle } from "@/components/PageTitle";
import { ProfessionalJournal } from "@/components/ProfessionalJournal";

export const metadata: Metadata = pageMeta({
  title: "Experience",
  description:
    "Work experience and education: Educational Technology Assistant at the University of San Agustin, MS CpE at Mapúa University, and independent AI systems work.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageTitle label="[ Experience ]">Experience.</PageTitle>
      <ExperienceTimeline />
      <ProfessionalJournal />
    </>
  );
}
