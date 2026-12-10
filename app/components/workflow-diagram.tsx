export type WorkflowSteps = readonly [string, string, string, string];

type WorkflowDiagramProps = {
  steps: WorkflowSteps;
  description: string;
};

const positions = [
  { x: 1, y: 1 },
  { x: 136, y: 1 },
  { x: 136, y: 44 },
  { x: 1, y: 44 },
] as const;

const nodeWidth = 117;
const nodeHeight = 25;

export function WorkflowDiagram({ steps, description }: WorkflowDiagramProps) {
  return (
    <svg
      viewBox="0 0 254 70"
      className="mx-auto block h-auto w-full max-w-[254px] font-sans"
      role="img"
      aria-label={`${description} Steps: ${steps.join(", then ")}.`}
    >
      <g fill="none" stroke="var(--workflow-arrow)" strokeWidth="1.25" strokeLinejoin="round" aria-hidden="true">
        <path d="M118 13.5H136 M131 10l5 3.5-5 3.5" />
        <path d="M194.5 26V44 M191 39l3.5 5 3.5-5" />
        <path d="M136 56.5H118 M123 53l-5 3.5 5 3.5" />
      </g>
      {positions.map(({ x, y }, index) => (
        <g key={index} aria-hidden="true">
          <rect x={x} y={y} width={nodeWidth} height={nodeHeight} rx={6} fill={index === 0 ? "var(--lime)" : "var(--surface)"} stroke={index === 0 ? "var(--workflow-arrow)" : "var(--card-border)"} />
          <text
            x={x + nodeWidth / 2}
            y={y + nodeHeight / 2}
            fill={index === 0 ? "var(--black)" : "var(--foreground)"}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="13"
            fontWeight="500"
          >
            {steps[index]}
          </text>
        </g>
      ))}
    </svg>
  );
}
