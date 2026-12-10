import { portfolioMetadata } from "../metadata";
import { PageBackground } from "../components/page-background";
import { ProjectList } from "../components/project-list";
import { SectionPage } from "../components/section-page";

export const metadata = portfolioMetadata("/projects", "Projects");

export default function ProjectsPage() {
  return (
    <div className="flex-1">
      <PageBackground variant="dither" />
      <SectionPage title="Things I've built." description="Exploring AI and software engineering through practical projects.">
        <ProjectList />
      </SectionPage>
    </div>
  );
}
