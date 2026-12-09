export const name = "Tejas Rapelli";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

type Education = {
  institution: string;
  degree: string;
  startYear: number;
  expectedGraduationYear: number;
};

type SkillGroup = { category: string; skills: readonly string[] };

export const site = {
  name,
  availability: "Available for internships",
  location: "Mumbai, India",
  introduction:
    "I'm a Computer Science Engineering student exploring artificial intelligence, machine learning and software development. I'm fascinated by how machines learn and reason, and I enjoy turning that curiosity into intelligent applications and autonomous agents.",
  aboutIntroduction:
    "I'm Tejas Rapelli, a final-year Computer Science Engineering student in Mumbai. I'm interested in AI, machine learning and the software engineering that puts them to work.",
  engineeringInterests:
    "I'm fascinated by how machines learn, reason and solve problems. I enjoy turning that curiosity into intelligent applications, autonomous agents and practical software systems.",
  contact: {
    email: "tejasrapelli2005@gmail.com",
    github: "https://github.com/scarytrickster",
    linkedin: "https://www.linkedin.com/in/tejas-rapelli-730149327/",
  },
  resumePath: "/resume/Tejas_Rapelli_Resume.pdf",
} as const;

export const education: Education = {
  institution: "Vidyavardhini’s College of Engineering and Technology",
  degree: "Bachelor of Engineering (B.E.) in Computer Science Engineering (Data Science)",
  startYear: 2023,
  expectedGraduationYear: 2027,
};

export const skillGroups: readonly SkillGroup[] = [
  { category: "Programming languages", skills: ["Python", "JavaScript", "TypeScript", "Java", "SQL"] },
  { category: "AI & machine learning", skills: ["NumPy", "Pandas", "Scikit-learn", "PyTorch", "Matplotlib"] },
  { category: "Generative AI", skills: ["LLMs", "RAG", "Agentic AI", "LangChain", "LangGraph", "OpenAI SDK", "Hugging Face Transformers"] },
  { category: "Backend development", skills: ["FastAPI", "REST APIs", "SQLAlchemy", "Node.js", "Express.js"] },
  { category: "Frontend development", skills: ["React", "Next.js"] },
  { category: "Databases", skills: ["PostgreSQL", "MongoDB", "Qdrant"] },
  { category: "Developer tools", skills: ["Git", "GitHub", "Linux", "Pytest"] },
];
