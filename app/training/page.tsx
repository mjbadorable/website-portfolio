import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageTitle } from "@/components/PageTitle";
import { TalksAndTraining } from "@/components/TalksAndTraining";

export const metadata: Metadata = pageMeta({
  title: "Training",
  description:
    "Training and enablement for faculty and academic staff: LMS onboarding, institutional system rollouts, grade encoding, and assessment tools.",
  path: "/training",
});

export default function TrainingPage() {
  return (
    <>
      <PageTitle label="[ Training ]">Training.</PageTitle>
      <TalksAndTraining />
    </>
  );
}
