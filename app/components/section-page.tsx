import type { ReactNode } from "react";
import { Container } from "./container";

type SectionPageProps = {
  title: string;
  description?: string;
  compact?: boolean;
  children: ReactNode;
};

export function SectionPage({ title, description, compact = false, children }: SectionPageProps) {
  return (
    <Container className={`page-flow ${compact ? "compact-page" : "page-spacing"}`}>
      <div>
        <h1 className="page-heading">{title}</h1>
        {description && (
          <p className="body-copy mt-3 max-w-[40rem] text-secondary">{description}</p>
        )}
      </div>
      {children}
    </Container>
  );
}
