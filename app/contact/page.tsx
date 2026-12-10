import { portfolioMetadata } from "../metadata";
import Image from "next/image";
import { ArrowUpRight, BriefcaseBusiness, GitFork, MapPin } from "lucide-react";
import { Availability } from "../components/availability";
import { Container } from "../components/container";
import { PageBackground } from "../components/page-background";
import { ResumeLink } from "../components/content-links";
import { CopyEmail } from "../components/copy-email";
import { RetroWindow } from "../components/retro-window";
import { site } from "../site";

export const metadata = portfolioMetadata("/contact", "Contact");

const socialLinks = [
  { label: "GitHub", description: "Explore my code and projects.", href: site.contact.github, Icon: GitFork },
  { label: "LinkedIn", description: "Let's connect professionally.", href: site.contact.linkedin, Icon: BriefcaseBusiness },
];

export default function ContactPage() {
  const { email } = site.contact;

  return (
    <Container className="compact-page">
      <PageBackground variant="dots" />
      <RetroWindow filename="contact.exe">
        <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[minmax(0,47fr)_minmax(0,53fr)] lg:gap-8 lg:p-6">
          <div>
            <h1 className="page-heading">Let&apos;s connect.</h1>
            <h2 className="mt-3 text-xl font-semibold">Good things start with a conversation.</h2>
            <p className="body-copy mt-2 max-w-[29rem] text-secondary">
              Have an interesting project, internship opportunity or just want to talk about AI, machine learning and technology? I&apos;d love to hear from you.
            </p>
            <div className="mt-4 grid gap-2">
              <Availability />
              <p className="flex items-center gap-2 text-sm text-secondary"><MapPin size={16} aria-hidden="true" />{site.location}</p>
            </div>
            <Image src="/images/agent-contact.svg" width={190} height={112} alt="Agent_01 holding an envelope" className="mt-4 h-auto w-36" />
          </div>

          <div className="border-t-2 border-divider pt-4 md:border-t-0 md:border-l-2 md:pt-0 md:pl-5 lg:pl-8">
            <section aria-labelledby="email" className="border-2 border-divider">
              <h2 id="email" className="border-b-2 border-divider bg-title-bar px-3 py-1.5 text-sm font-medium">Email</h2>
              <div className="grid justify-items-start gap-1 px-3 pt-1 pb-3">
                <a href={`mailto:${email}`} className="text-link inline-flex min-h-11 max-w-full items-center gap-2 text-[clamp(1.0625rem,1.9vw,1.5rem)] font-medium [overflow-wrap:anywhere]">
                  <span className="min-w-0">{email}</span>
                  <ArrowUpRight className="link-arrow shrink-0" size={16} aria-hidden="true" />
                </a>
                <CopyEmail email={email} />
              </div>
            </section>
            <ul role="list" className="mt-3 border-2 border-divider bg-surface">
              {socialLinks.map(({ label, description, href, Icon }) => (
                <li key={label} className="not-last:border-b-2 border-divider">
                  <a href={href} className="quick-link grid min-h-11 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-2">
                    <Icon size={18} aria-hidden="true" />
                    <span><span className="block leading-tight font-semibold">{label}</span><span className="block text-sm">{description}</span></span>
                    <ArrowUpRight size={16} className="link-arrow" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3"><ResumeLink /></div>
          </div>
        </div>
      </RetroWindow>
    </Container>
  );
}
