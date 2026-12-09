export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  purpose: string;
  technologies: readonly string[];
  features: readonly string[];
  achievements?: readonly string[];
  repository?: string;
  status?: "In progress";
};

export const projects: readonly Project[] = [
  {
    id: "nanocode",
    title: "NanoCode",
    category: "Agentic AI",
    description: "An autonomous LLM coding agent that plans and decomposes repository tasks.",
    purpose: "Break down repository tasks and limit the context each task consumes.",
    technologies: ["Python", "LLMs", "OpenRouter", "Pytest"],
    features: [
      "Planner–executor workflows with tool calling, reflection, and Recursive Language Model (RLM) task decomposition.",
      "Repository filtering and context compression, with rate-limit handling, bounded retries, and failure isolation.",
    ],
    achievements: [
      "Reduced context consumption by 92%, from 400K to 31K tokens.",
      "Achieved a 2.9× speedup in parallel child-task execution using three workers.",
      "Supported reliability with 554 deterministic offline tests.",
    ],
    repository: "https://github.com/scarytrickster/Nanocode",
  },
  {
    id: "agentic-rag",
    title: "Enterprise-Grade Agentic RAG Platform",
    category: "Generative AI",
    description: "A retrieval-augmented generation pipeline with intent routing, semantic retrieval, and reranking.",
    purpose: "Retrieve relevant context for each query and evaluate how well it supports generated answers.",
    technologies: ["Python", "LangGraph", "FastAPI", "Qdrant", "RAGAS", "Portkey"],
    features: [
      "Routes by intent, retrieves the top 15 results, and uses FlashRank cross-encoder reranking to select the top five.",
      "Uses Portkey for LLM fallback, automated retries, and semantic caching, with NeMo Guardrails to mitigate prompt injection and jailbreak attempts.",
      "Uses LangSmith and Logfire for observability.",
    ],
    achievements: [
      "Implemented RAGAS evaluation for faithfulness, context precision, and context recall using a 58-document adversarial corpus.",
    ],
    repository: "https://github.com/scarytrickster/Enterprise-Grade-Rag-app",
  },
  {
    id: "agentic-commerce",
    title: "Agentic Commerce Platform",
    category: "Full-stack AI",
    status: "In progress",
    description: "A full-stack commerce platform with natural-language product discovery and an approval-based shopping agent.",
    purpose: "Help shoppers find products in natural language and retain control through human approval.",
    technologies: ["Python", "FastAPI", "LangGraph", "Next.js", "PostgreSQL", "Qdrant"],
    features: [
      "Asynchronous PostgreSQL access with SQLAlchemy.",
      "Jina embeddings, Qdrant vector search, and Qwen3 reranking, with human-in-the-loop approval in the LangGraph shopping agent.",
      "JWT authentication, cart management, checkout, inventory validation, and Razorpay payments with signature verification.",
    ],
    repository: "https://github.com/scarytrickster/agentic-commerce",
  },
];
