import { portfolioMetadata } from "../metadata";
import { Container } from "../components/container";
import { PageBackground } from "../components/page-background";
import { ResumeLink } from "../components/content-links";
import { RetroWindow } from "../components/retro-window";
import { education, site, skillGroups } from "../site";

export const metadata = portfolioMetadata("/about", "About");

export default function AboutPage() {
  return (
    <Container className="compact-page">
      <PageBackground variant="grid" />
      <RetroWindow filename="about-tejas.txt">
        <div className="p-4 sm:p-5 lg:p-6">
          <h1 className="page-heading">A little about me.</h1>
          <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-8">
            <div>
              <div className="body-copy space-y-2 text-secondary">
                <p>{site.aboutIntroduction}</p>
                <p>{site.engineeringInterests}</p>
              </div>
              <section className="mt-3 border-t-2 border-divider pt-2.5" aria-labelledby="education">
                <h2 id="education" className="section-heading">Education</h2>
                <p className="mt-2 font-semibold">{education.institution}</p>
                <p className="body-copy text-secondary">{education.degree}</p>
                <p className="mt-1 text-sm text-muted">{education.startYear}–{education.expectedGraduationYear} · Expected graduation {education.expectedGraduationYear}</p>
                <div className="mt-3"><ResumeLink /></div>
              </section>
            </div>
            <section className="border-t-2 border-divider pt-4 md:border-t-0 md:border-l-2 md:pt-0 md:pl-5 lg:pl-8" aria-labelledby="expertise">
              <h2 id="expertise" className="section-heading">Technical skills</h2>
              <dl className="mt-2 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                {skillGroups.map(({ category, skills }) => (
                  <div key={category} className="border-t border-divider py-1.5">
                    <dt className="font-semibold leading-tight">{category}</dt>
                    <dd className="mt-0.5 text-sm leading-snug text-secondary">{skills.join(", ")}</dd>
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
