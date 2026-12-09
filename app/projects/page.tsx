import type { Metadata } from "next";
import { ProjectList } from "../components/project-list";
import { SectionPage } from "../components/section-page";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <SectionPage
      title="Things I've built."
      description="A collection of engineering projects, experiments and intelligent systems."
    >
      <ProjectList />
    </SectionPage>
  );
}
