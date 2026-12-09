import { DotMatrix } from "./dot-matrix";

export function PageBackground({ variant }: { variant: "interactive" | "dots" | "grid" }) {
  return (
    <div aria-hidden="true" className={`page-pattern ${variant === "grid" ? "page-pattern-grid" : "page-pattern-dots"}`}>
      {variant === "interactive" && <DotMatrix />}
    </div>
  );
}
