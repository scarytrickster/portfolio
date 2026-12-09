import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "../site";

export function RetroButton({ href, children, download = false }: {
  href: string;
  children: ReactNode;
  download?: boolean;
}) {
  const content = <span className="retro-button-content">{children}</span>;
  if (href.startsWith("/") && !download) {
    return <Link href={href} className="retro-button">{content}</Link>;
  }

  return <a href={href} download={download || undefined} className="retro-button">{content}</a>;
}

export function ResumeLink() {
  return (
    <RetroButton href={site.resumePath} download>
      Download resume <ArrowDown className="link-arrow" size={15} aria-hidden="true" />
    </RetroButton>
  );
}

export function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="text-link inline-flex min-h-11 w-fit items-center gap-1.5 text-base font-medium">
      {label}<ArrowUpRight className="link-arrow" size={15} aria-hidden="true" />
    </a>
  );
}
