import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-[calc(100%-2.5rem)] max-w-portfolio sm:w-[calc(100%-4rem)] ${className}`}>{children}</div>;
}
