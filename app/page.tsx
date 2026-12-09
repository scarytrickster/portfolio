import Link from "next/link";
import { ArrowUpRight, BrainCircuit, CodeXml, Workflow } from "lucide-react";
import { Availability } from "./components/availability";
import { Container } from "./components/container";
import { contentLinkClass, ExternalLink, ResumeLink } from "./components/content-links";
import { site } from "./site";

const interests = [
  {
    title: "Artificial Intelligence & Machine Learning",
    description: "Understanding how machines learn, reason and solve complex problems.",
    Icon: BrainCircuit,
  },
  {
    title: "Agentic AI",
    description: "Exploring autonomous agents, LLM applications, retrieval systems and intelligent workflows.",
    Icon: Workflow,
  },
  {
    title: "Software Engineering",
    description: "Building reliable, maintainable and scalable software applications.",
    Icon: CodeXml,
  },
];

export default function Home() {
  return (
    <Container className="compact-page page-flow">
      <section className="grid gap-4" aria-labelledby="hero-title">
        <Availability />
        <h1 id="hero-title" className="hero-heading">
          <span className="block">Curious about intelligence.</span>{" "}
          <span className="block text-secondary">Passionate about building.</span>
        </h1>
        <div className="body-copy max-w-[45rem] space-y-2.5 text-secondary">
          <p>{site.introduction}</p>
          <p>{site.engineeringInterests}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 sm:gap-x-7">
          <Link href="/projects" className={contentLinkClass}>
            Explore projects <ArrowUpRight className="link-arrow" size={14} aria-hidden="true" />
          </Link>
          <ResumeLink />
          <ExternalLink href={site.contact.github} label="GitHub" />
          <ExternalLink href={site.contact.linkedin} label="LinkedIn" />
        </div>
      </section>
      <section className="grid gap-3 border-t border-divider pt-4" aria-labelledby="exploring">
        <h2 id="exploring" className="section-heading">Currently Exploring</h2>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-7">
          {interests.map(({ title, description, Icon }) => (
            <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3">
              <Icon className="mt-1 text-secondary" size={17} strokeWidth={1.65} aria-hidden="true" />
              <div>
                <h3 className="font-medium leading-snug">{title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-secondary">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
