import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageTitle } from "@/components/PageTitle";
import { ProjectWorkspace } from "@/components/ProjectWorkspace";
import { TechStackAndProjects } from "@/components/TechStackAndProjects";

export const metadata: Metadata = pageMeta({
  title: "Projects",
  description:
    "Selected projects: web apps and systems built around real operational problems, from academic workflows to developer tooling.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageTitle label="[ Projects ]">Projects.</PageTitle>
      <ProjectWorkspace />
      <TechStackAndProjects />
    </>
  );
}
