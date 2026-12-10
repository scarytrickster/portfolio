import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../projects";
import { RetroButton } from "./content-links";
import { ProjectPreview } from "./project-preview";
import { RetroWindow } from "./retro-window";

function ProjectWindow({ project, index }: { project: Project; index: number }) {
  const highlights = project.achievements ?? project.highlights;

  return (
    <RetroWindow id={project.id} filename={`${project.id}.exe`} className="project-window h-full scroll-mt-4">
      <ProjectPreview steps={project.previewSteps} caption={project.previewCaption} />
      <div className="project-window-body flex flex-1 flex-col items-start gap-2 p-4">
        <p className="font-mono text-meta leading-tight text-muted">
          {String(index + 1).padStart(2, "0")} / {project.category}{project.status && ` · ${project.status}`}
        </p>
        <h2 className="card-heading">{project.title}</h2>
        <p className="body-copy text-secondary">{project.description}</p>
        <ul aria-label="Technologies" className="project-chips flex flex-wrap gap-1.5 font-mono text-meta leading-tight font-medium text-muted">
          {project.technologies.map((technology) => (
            <li key={technology} className="rounded-lg border border-divider bg-title-bar px-1.5 py-px">{technology}</li>
          ))}
        </ul>
        {highlights && (
          <ul className="list-disc pl-4 text-meta leading-relaxed text-secondary">
            {highlights.map((achievement) => <li key={achievement}>{achievement}</li>)}
          </ul>
        )}
        {project.repository && (
          <div className="mt-auto pt-1">
            <RetroButton href={project.repository}>
              View Project <span className="sr-only"> — {project.title} on GitHub</span>
              <ArrowUpRight className="link-arrow" size={15} aria-hidden="true" />
            </RetroButton>
          </div>
        )}
      </div>
    </RetroWindow>
  );
}

export function ProjectList() {
  return (
    <ol role="list" className="project-grid grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li key={project.id} className="min-w-0" data-project-entry>
          <ProjectWindow project={project} index={index} />
        </li>
      ))}
    </ol>
  );
}
