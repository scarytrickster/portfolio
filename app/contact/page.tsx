import type { Metadata } from "next";
import { ArrowUpRight, BriefcaseBusiness, GitFork, MapPin } from "lucide-react";
import { Availability } from "../components/availability";
import { Container } from "../components/container";
import { ResumeLink } from "../components/content-links";
import { CopyEmail } from "../components/copy-email";
import { site } from "../site";

export const metadata: Metadata = { title: "Contact" };

const socialLinks = [
  { label: "GitHub", description: "Explore my code and projects.", href: site.contact.github, Icon: GitFork },
  { label: "LinkedIn", description: "Let's connect professionally.", href: site.contact.linkedin, Icon: BriefcaseBusiness },
];

export default function ContactPage() {
  const { email } = site.contact;

  return (
    <Container className="compact-page page-flow items-start gap-x-8 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-x-14">
      <div>
        <h1 className="page-heading">Let&apos;s connect.</h1>
        <h2 className="section-heading mt-4">Good things start with a conversation.</h2>
        <p className="body-copy mt-2 max-w-[29rem] text-secondary">
          Have an interesting project, internship opportunity or just want to talk about AI and technology? I&apos;d love to hear from you.
        </p>
        <div className="mt-5 grid gap-3">
          <Availability />
          <p className="flex items-center gap-2 text-[0.9375rem] text-secondary">
            <MapPin size={15} aria-hidden="true" /> {site.location}
          </p>
        </div>
      </div>

      <div>
        <section className="border-y border-divider py-3" aria-labelledby="email">
          <h2 id="email" className="font-mono text-xs text-secondary">Email</h2>
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <a href={`mailto:${email}`} className="text-link inline-flex min-h-11 max-w-full items-center gap-2 text-[clamp(1rem,1.65vw,1.375rem)] font-medium tracking-tight [overflow-wrap:anywhere]">
              <span className="min-w-0">{email}</span>
              <ArrowUpRight className="link-arrow shrink-0" size={16} aria-hidden="true" />
            </a>
            <CopyEmail email={email} />
          </div>
        </section>

        <ul className="grid gap-x-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {socialLinks.map(({ label, description, href, Icon }) => (
            <li key={label} className="border-b border-divider">
              <a href={href} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 py-3">
                <Icon size={17} strokeWidth={1.65} className="mt-0.5 text-secondary" aria-hidden="true" />
                <span>
                  <span className="block font-medium">{label}</span>
                  <span className="mt-0.5 block text-[0.9375rem] leading-snug text-secondary">{description}</span>
                </span>
                <ArrowUpRight size={16} className="link-arrow mt-0.5 text-secondary group-hover:text-foreground" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-1"><ResumeLink /></div>
      </div>
    </Container>
  );
}
