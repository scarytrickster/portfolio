import { site } from "../site";

export function Availability() {
  return (
    <p className="flex items-center gap-2.5 font-mono text-xs text-secondary">
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-available" />
      {site.availability}
    </p>
  );
}
