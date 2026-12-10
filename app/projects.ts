import type { WorkflowSteps } from "./components/workflow-diagram";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  purpose: string;
  technologies: readonly string[];
  previewSteps: WorkflowSteps;
  previewCaption: string;
  features: readonly string[];
  achievements?: readonly string[];
  highlights?: readonly string[];
  repository?: string;
  status?: "In progress";
};

export const projects: readonly Project[] = [
  {
    id: "nanocode",
    previewCaption: "Conceptual agent workflow.",
    previewSteps: ["Repository", "Planner", "Parallel tasks", "Reflection"],
    title: "NanoCode",
    category: "Agentic AI",
    description: "An autonomous LLM coding agent for planning and breaking down repository tasks.",
    purpose: "Break down repository tasks and limit the context each task consumes.",
    technologies: ["Python", "LLMs", "OpenRouter", "Pytest"],
    features: [
      "Planner–executor workflows with tool calling, reflection, and Recursive Language Model (RLM) task decomposition.",
      "Repository filtering and context compression, with rate-limit handling, bounded retries, and failure isolation.",
    ],
    achievements: [
      "92% less context used (400K → 31K tokens).",
      "2.9× faster parallel child-task execution with three workers.",
      "554 deterministic offline tests.",
    ],
    repository: "https://github.com/scarytrickster/Nanocode",
  },
  {
    id: "agentic-rag",
    previewCaption: "Conceptual retrieval workflow.",
    previewSteps: ["Query", "Intent routing", "Retrieval", "Reranking"],
    title: "Agentic RAG Platform",
    category: "Generative AI",
    description: "An agentic RAG pipeline with intent routing, semantic retrieval, and reranking.",
    purpose: "Retrieve relevant context for each query and evaluate how well it supports generated answers.",
    technologies: ["Python", "LangGraph", "FastAPI", "Qdrant", "RAGAS", "Portkey"],
    features: [
      "Routes by intent, retrieves the top 15 results, and uses FlashRank cross-encoder reranking to select the top five.",
      "Uses Portkey for LLM fallback, automated retries, and semantic caching, with NeMo Guardrails to mitigate prompt injection and jailbreak attempts.",
      "Uses LangSmith and Logfire for observability.",
    ],
    achievements: [
      "RAGAS evaluated faithfulness, context precision, and context recall on a 58-document adversarial corpus.",
    ],
    repository: "https://github.com/scarytrickster/Enterprise-Grade-Rag-app",
  },
  {
    id: "agentic-commerce",
    previewCaption: "Conceptual shopping workflow.",
    previewSteps: ["Shopper query", "Product retrieval", "Agent", "Approval"],
    title: "Agentic Commerce Platform",
    category: "Full-stack AI",
    status: "In progress",
    description: "Full-stack commerce with natural-language product search, human approval for actions taken by the shopping agent, and Razorpay payment signature verification.",
    purpose: "Help shoppers find products in natural language and retain control through human approval.",
    technologies: ["Python", "FastAPI", "LangGraph", "Next.js", "PostgreSQL", "Qdrant"],
    features: [
      "Asynchronous PostgreSQL access with SQLAlchemy.",
      "Jina embeddings, Qdrant vector search, and Qwen3 reranking, with human-in-the-loop approval in the LangGraph shopping agent.",
      "JWT authentication, cart management, checkout, inventory validation, and Razorpay payments with signature verification.",
    ],
    highlights: [
      "Product retrieval with Jina embeddings, Qdrant, and Qwen3 reranking.",
      "Authenticated shopping cart, checkout, and inventory validation.",
    ],
    repository: "https://github.com/scarytrickster/agentic-commerce",
  },
];
