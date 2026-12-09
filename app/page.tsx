import Image from "next/image";
import { ArrowUpRight, BrainCircuit, CodeXml, Workflow } from "lucide-react";
import { Availability } from "./components/availability";
import { Container } from "./components/container";
import { ExternalLink, ResumeLink, RetroButton } from "./components/content-links";
import { site } from "./site";

const interests = [
  {
    title: "AI & Machine Learning",
    description: "Exploring how machines learn, reason and solve problems.",
    Icon: BrainCircuit,
  },
  {
    title: "Agentic AI",
    description: "Building autonomous agents and intelligent LLM workflows.",
    Icon: Workflow,
  },
  {
    title: "Software Engineering",
    description: "Developing reliable and scalable software systems.",
    Icon: CodeXml,
  },
];

export default function Home() {
  return (
    <>
      <Container className="home-hero grid items-center gap-x-6 gap-y-4 py-6 md:grid-cols-[minmax(0,57fr)_minmax(0,43fr)] lg:gap-x-10">
        <section aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero-heading">Hello.<br />I&apos;m Tejas.</h1>
          <p className="mt-3 text-xl leading-tight font-semibold sm:text-2xl">Curious about AI. Passionate about building.</p>
          <p className="home-intro mt-2 max-w-xl text-secondary">{site.introduction}</p>
          <div className="mt-3"><Availability /></div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex flex-wrap gap-3">
              <RetroButton href="/projects">Explore my projects <ArrowUpRight size={15} aria-hidden="true" /></RetroButton>
              <ResumeLink />
            </div>
            <div className="flex flex-wrap gap-x-4">
              <ExternalLink href={site.contact.github} label="GitHub" />
              <ExternalLink href={site.contact.linkedin} label="LinkedIn" />
            </div>
          </div>
        </section>
        <figure className="grid justify-items-center gap-1">
          <Image src="/images/agent-01.svg" width={480} height={370} alt="Agent_01, a smiling CRT-headed robot waving" preload className="hero-agent" />
          <figcaption className="border-2 border-divider bg-title-bar px-3 py-1 text-xs font-medium tracking-[.12em]">AGENT_01 — ONLINE</figcaption>
        </figure>
      </Container>
      <section className="dither border-t-2 border-divider" aria-labelledby="exploring">
        <Container className="home-exploring py-4">
          <h2 id="exploring" className="mb-2.5 text-[clamp(1.375rem,2vw,1.5rem)] leading-tight font-semibold">Currently exploring</h2>
          <ul role="list" className="grid gap-3 md:grid-cols-3">
            {interests.map(({ title, description, Icon }) => (
              <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 border-2 border-divider bg-background p-2.5">
                <Icon className="mt-0.5" size={18} aria-hidden="true" />
                <div>
                  <h3 className="text-base leading-tight font-semibold">{title}</h3>
                  <p className="mt-0.5 text-sm leading-snug text-secondary">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
