import { site } from "../site";

export function Availability() {
  return (
    <p className="flex items-center gap-2 text-sm font-medium text-secondary">
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-available" />
      {site.availability}
    </p>
  );
}
