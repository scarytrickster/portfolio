import { site } from "../site";

export function Availability() {
  return (
    <p className="availability-label flex items-center gap-1.5">
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-available" />
      {site.availability}
    </p>
  );
}
