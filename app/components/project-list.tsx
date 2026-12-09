import { projects } from "../projects";
import { ExternalLink } from "./content-links";

export function ProjectList() {
  return (
    <ol role="list" className="border-y border-divider">
      {projects.map((project, index) => (
        <li key={project.id} id={project.id} className="grid scroll-mt-6 grid-cols-[auto_minmax(0,1fr)] gap-x-4 border-divider py-5 not-last:border-b sm:gap-x-7 md:grid-cols-[2.25rem_minmax(0,1fr)_auto]">
          <span aria-hidden="true" className="pt-1 font-mono text-xs text-secondary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="font-mono text-xs leading-relaxed text-secondary">
              {project.category}{project.status && ` · ${project.status}`}
            </p>
            <h2 className="section-heading mt-1">{project.title}</h2>
            <p className="body-copy mt-2 max-w-[46rem] text-secondary">{project.description}</p>
            <p className="mt-2 font-mono text-xs leading-relaxed text-secondary">{project.technologies.join(" · ")}</p>
          </div>
          {project.repository && (
            <div className="col-start-2 mt-1 self-center md:col-start-3 md:mt-0">
              <ExternalLink href={project.repository} label="GitHub" context={project.title} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
