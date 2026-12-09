import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "../site";

export const contentLinkClass = "text-link inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium";

export function ResumeLink() {
  return (
    <a href={site.resumePath} download className={contentLinkClass}>
      Download resume <ArrowDown size={14} aria-hidden="true" />
    </a>
  );
}

export function ExternalLink({ href, label, context }: { href: string; label: string; context?: string }) {
  return (
    <a href={href} className={contentLinkClass}>
      {label}{context && <span className="sr-only"> for {context}</span>}
      <ArrowUpRight className="link-arrow" size={14} aria-hidden="true" />
    </a>
  );
}
