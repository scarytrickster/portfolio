import type { ReactNode } from "react";
import { Container } from "./container";

export function SectionPage({ title, description, children }: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Container className="page-spacing pb-8">
      <h1 className="page-heading">{title}</h1>
      {description && <p className="body-copy mt-1.5 text-secondary">{description}</p>}
      <div className="mt-3.5">{children}</div>
    </Container>
  );
}
