import { WorkflowDiagram, type WorkflowSteps } from "./workflow-diagram";

export function ProjectPreview({ steps, caption }: { steps: WorkflowSteps; caption: string }) {
  return (
    <figure className="workflow-preview dither grid content-center gap-2.5 border-b border-divider px-2.5 py-1">
      <WorkflowDiagram steps={steps} description={caption} />
      <figcaption className="justify-self-center rounded-lg bg-title-bar px-1.5 font-mono text-meta text-muted leading-tight">{caption}</figcaption>
    </figure>
  );
}
