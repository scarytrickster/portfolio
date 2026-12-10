import { portfolioMetadata } from "../metadata";
import { Container } from "../components/container";
import { PageBackground } from "../components/page-background";
import { ResumeLink } from "../components/content-links";
import { RetroWindow } from "../components/retro-window";
import { education, site, skillGroups } from "../site";

const skillList = new Intl.ListFormat("en-US", { style: "long" });

export const metadata = portfolioMetadata("/about", "About");

export default function AboutPage() {
  return (
    <Container className="page-spacing pb-8">
      <PageBackground variant="dots" />
      <RetroWindow filename="about-tejas.txt" className="about-window">
        <div className="p-5 xl:p-6">
          <h1 className="page-heading">A little about me.</h1>
          <div className="mt-2.5 grid gap-4 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-6">
            <div>
              <div className="body-copy space-y-2 text-secondary">
                <p>{site.aboutIntroduction}</p>
                <p>{site.engineeringInterests}</p>
              </div>
              <section className="education-panel mt-3 rounded-2xl border-(length:--frame-width) border-card-edge bg-surface p-3" aria-labelledby="education">
                <h2 id="education" className="section-heading">Education</h2>
                <p className="mt-2 font-semibold">{education.institution}</p>
                <p className="body-copy text-secondary">{education.degree}</p>
                <p className="mt-1 font-mono text-meta text-muted">{education.startYear} – {education.expectedGraduationYear} (Expected)</p>
                <div className="mt-3"><ResumeLink /></div>
              </section>
            </div>
            <section className="border-t border-divider pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5 lg:pl-8" aria-labelledby="expertise">
              <h2 id="expertise" className="section-heading">Technical skills</h2>
              <dl className="mt-2 grid gap-2.5 sm:grid-cols-2">
                {skillGroups.map(({ category, skills }) => (
                  <div key={category} className="skill-card last:col-span-full rounded-2xl border-(length:--frame-width) border-card-edge bg-surface p-3">
                    <dt className="card-heading">{category}</dt>
                    <dd className="mt-0.5 text-sm leading-normal text-secondary">{skillList.format(skills)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>
      </RetroWindow>
    </Container>
  );
}
