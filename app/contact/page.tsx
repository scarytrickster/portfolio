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
    <Container className="page-spacing pb-8">
      <PageBackground variant="dots" />
      <RetroWindow filename="contact.exe" className="contact-window">
        <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[minmax(0,47fr)_minmax(0,53fr)] lg:gap-6">
          <div>
            <h1 className="page-heading">Let&apos;s connect.</h1>
            <h2 className="section-heading mt-2">Good things start with a conversation.</h2>
            <p className="body-copy mt-1.5 max-w-[29rem] text-secondary">
              Have an interesting project or internship opportunity in mind, or just want to talk about AI, machine learning, and technology? I&apos;d love to hear from you.
            </p>
            <div className="mt-3 grid gap-1.5">
              <Availability />
              <p className="flex items-center gap-2 text-sm text-secondary"><MapPin size={16} aria-hidden="true" />{site.location}</p>
            </div>
            <Image src="/images/agent-contact.svg" width={190} height={112} alt="Agent_01 holding an envelope" className="contact-agent mt-3 h-auto w-44" />
          </div>

          <div className="border-t border-divider pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5 lg:pl-8">
            <section aria-labelledby="email" className="contact-email-panel rounded-2xl border-(length:--frame-width) border-card-edge bg-surface">
              <h2 id="email" className="contact-card-header">Email</h2>
              <div className="grid justify-items-start gap-0.5 px-3 pt-1 pb-2">
                <a href={`mailto:${email}`} className="text-link inline-flex min-h-11 max-w-full items-center gap-2 text-base font-medium [overflow-wrap:anywhere]">
                  <span className="min-w-0">{email}</span>
                  <ArrowUpRight className="link-arrow shrink-0" size={16} aria-hidden="true" />
                </a>
                <CopyEmail email={email} />
              </div>
            </section>
            <section aria-labelledby="social-links" className="contact-socials mt-3 rounded-2xl border-(length:--frame-width) border-card-edge bg-surface">
              <h2 id="social-links" className="contact-card-header">Social links</h2>
              <ul role="list">
                {socialLinks.map(({ label, description, href, Icon }) => (
                  <li key={label} className="not-last:border-b border-divider">
                    <a href={href} className="quick-link grid min-h-11 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-1.5">
                      <Icon size={18} aria-hidden="true" />
                      <span><span className="block text-sm leading-[1.3] font-medium">{label}</span><span className="block text-sm">{description}</span></span>
                      <ArrowUpRight size={16} className="link-arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            <div className="mt-3"><ResumeLink /></div>
          </div>
        </div>
      </RetroWindow>
    </Container>
  );
}
