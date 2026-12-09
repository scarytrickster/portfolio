import type { ReactNode } from "react";
import { Container } from "./container";

export function SectionPage({ title, description, children }: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Container className="section-page py-5 lg:py-6">
      <h1 className="text-[clamp(2.25rem,3.1vw,2.625rem)] leading-none font-semibold">{title}</h1>
      {description && <p className="mt-2 text-[clamp(0.9375rem,1.25vw,1rem)] leading-snug text-secondary">{description}</p>}
      <div className="mt-4">{children}</div>
    </Container>
  );
}
