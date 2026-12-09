import type { Metadata } from "next";
import { ResumeLink } from "../components/content-links";
import { SectionPage } from "../components/section-page";
import { education, site, skillGroups } from "../site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <SectionPage title="A little about me." compact>
      <div className="grid gap-8 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-14">
        <div>
          <div className="body-copy space-y-3 border-t border-divider pt-4 text-secondary">
            <p>{site.aboutIntroduction}</p>
            <p>{site.engineeringInterests}</p>
          </div>
          <section className="mt-6 border-t border-divider pt-4" aria-labelledby="education">
            <h2 id="education" className="section-heading">Education</h2>
            <p className="mt-3 font-medium">{education.institution}</p>
            <p className="body-copy mt-1 text-secondary">{education.degree}</p>
            <p className="mt-2 font-mono text-xs leading-relaxed text-secondary">
              {education.startYear}–{education.expectedGraduationYear} · Expected graduation {education.expectedGraduationYear}
            </p>
            <ResumeLink />
          </section>
        </div>
        <section className="border-t border-divider pt-4" aria-labelledby="expertise">
          <h2 id="expertise" className="section-heading">Technical expertise</h2>
          <dl className="mt-3">
            {skillGroups.map(({ category, skills }) => (
              <div key={category} className="grid gap-x-4 gap-y-1 border-divider py-2 not-last:border-b lg:grid-cols-[11.5rem_minmax(0,1fr)]">
                <dt className="text-[0.9375rem] leading-normal font-medium">{category}</dt>
                <dd className="text-[0.9375rem] leading-normal text-secondary">{skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </SectionPage>
  );
}
