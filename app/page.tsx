import { AgentMascot } from "./components/agent-mascot";
import { ArrowUpRight, BrainCircuit, CodeXml, Workflow } from "lucide-react";
import { Availability } from "./components/availability";
import { Container } from "./components/container";
import { PageBackground } from "./components/page-background";
import { ExternalLink, ResumeLink, RetroButton } from "./components/content-links";
import { site } from "./site";

const interests = [
  {
    title: "AI & machine learning",
    description: "Exploring how machines learn, reason, and solve problems.",
    Icon: BrainCircuit,
  },
  {
    title: "Agentic AI",
    description: "Building autonomous agents and intelligent LLM workflows.",
    Icon: Workflow,
  },
  {
    title: "Software engineering",
    description: "Developing reliable and scalable software systems.",
    Icon: CodeXml,
  },
];

export default function Home() {
  return (
    <>
      <PageBackground variant="dots" />
      <Container className="page-spacing home-hero grid items-center gap-x-6 gap-y-6 pb-8 md:grid-cols-[minmax(0,57fr)_minmax(0,43fr)] lg:gap-x-10">
        <section aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero-heading">Hello.<br />I&apos;m <span className="hero-highlight">Tejas.</span></h1>
          <p className="hero-subheading text-[1.375rem] leading-[1.3] font-semibold">Curious about AI. Passionate about building.</p>
          <p className="home-intro body-copy mt-3 text-secondary">{site.introduction}</p>
          <div className="mt-3"><Availability /></div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex flex-wrap gap-2.5">
              <RetroButton href="/projects">Explore my projects <ArrowUpRight className="link-arrow" size={15} aria-hidden="true" /></RetroButton>
              <ResumeLink />
            </div>
            <div className="flex flex-wrap gap-x-4">
              <ExternalLink href={site.contact.github} label="GitHub" />
              <ExternalLink href={site.contact.linkedin} label="LinkedIn" />
            </div>
          </div>
        </section>
        <AgentMascot />
      </Container>
      <section className="dither border-t border-divider" aria-labelledby="exploring">
        <Container className="home-exploring py-6">
          <h2 id="exploring" className="section-heading mb-2">Currently exploring</h2>
          <ul role="list" className="grid gap-3 md:grid-cols-3">
            {interests.map(({ title, description, Icon }) => (
              <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 rounded-2xl border-(length:--frame-width) border-card-edge bg-surface p-2">
                <Icon className="mt-0.5" size={18} aria-hidden="true" />
                <div>
                  <h3 className="card-heading">{title}</h3>
                  <p className="mt-1 text-meta leading-relaxed text-secondary">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
