import { portfolioMetadata } from "../metadata";
import { ProjectList } from "../components/project-list";
import { SectionPage } from "../components/section-page";

export const metadata = portfolioMetadata("/projects", "Projects");

export default function ProjectsPage() {
  return (
    <div className="dither min-h-full">
      <SectionPage title="Things I've built." description="Exploring AI and software engineering through practical projects.">
        <ProjectList />
      </SectionPage>
    </div>
  );
}
