import { WorkflowDiagram, type WorkflowSteps } from "./workflow-diagram";

export function ProjectPreview({ steps, caption }: { steps: WorkflowSteps; caption: string }) {
  return (
    <figure className="dither grid content-center gap-1 border-b-2 border-divider px-2.5 py-1.5">
      <WorkflowDiagram steps={steps} description={caption} />
      <figcaption className="justify-self-center bg-surface px-1 text-xs leading-tight">{caption}</figcaption>
    </figure>
  );
}
