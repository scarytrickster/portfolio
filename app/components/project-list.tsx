import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../projects";
import { RetroButton } from "./content-links";
import { ProjectPreview } from "./project-preview";
import { RetroWindow } from "./retro-window";

function ProjectWindow({ project, index }: { project: Project; index: number }) {
  return (
    <RetroWindow id={project.id} filename={`${project.id}.exe`} className="project-window h-full scroll-mt-4">
      <ProjectPreview steps={project.previewSteps} caption={project.previewCaption} />
      <div className="project-window-body flex flex-1 flex-col items-start gap-2 p-4">
        <p className="text-[0.8125rem] leading-tight font-medium text-muted">
          {String(index + 1).padStart(2, "0")} / {project.category}{project.status && ` · ${project.status}`}
        </p>
        <h2 className="text-[clamp(1.25rem,1.65vw,1.375rem)] leading-tight font-semibold">{project.title}</h2>
        <p className="text-[0.9375rem] leading-snug text-secondary">{project.description}</p>
        <p className="text-[0.8125rem] leading-snug font-medium text-secondary">{project.technologies.join(" · ")}</p>
        {project.achievements && (
          <ul className="list-disc space-y-0.5 pl-4 text-sm leading-snug text-secondary">
            {project.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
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
    <ol role="list" className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li key={project.id} className="min-w-0" data-project-entry>
          <ProjectWindow project={project} index={index} />
        </li>
      ))}
    </ol>
  );
}
