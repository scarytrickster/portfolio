"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { name, navigation } from "../site";
import { AgentIcon } from "./agent-icon";
import { Container } from "./container";
import { ThemeToggle } from "./theme-toggle";

type NavigationHref = (typeof navigation)[number]["href"];

export function Navigation() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<NavigationHref | null>(null);
  const [focused, setFocused] = useState<NavigationHref | null>(null);
  const reduceMotion = useReducedMotion();
  const active = navigation.find(({ href }) => pathname === href || (
    href !== "/" && pathname.startsWith(`${href}/`)
  ))?.href;
  const selected = hovered ?? focused ?? active;

  return (
    <header className="portfolio-nav relative z-10 shrink-0 bg-title-bar">
      <Container className="grid grid-cols-[1fr_auto] items-center gap-x-4 pt-1 sm:min-h-16 sm:grid-cols-[1fr_auto_1fr] sm:pt-0">
        <Link href="/" className="nav-brand col-start-1 row-start-1 flex min-h-11 w-fit items-center gap-2 text-lg font-semibold">
          <AgentIcon />{name}
        </Link>
        <nav aria-label="Primary" className="col-span-2 col-start-1 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1" onPointerLeave={() => setHovered(null)}>
          <ul className="flex flex-wrap justify-between sm:justify-start sm:gap-x-2">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active === href ? "page" : undefined}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered(href);
                  }}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) {
                      setHovered(null);
                      setFocused(href);
                    }
                  }}
                  onBlur={() => setFocused(null)}
                  className="relative flex min-h-11 min-w-11 items-center justify-center px-3 text-[0.9375rem] font-medium text-secondary transition-colors duration-150 hover:text-foreground focus-visible:text-foreground aria-[current=page]:text-foreground motion-reduce:transition-none"
                >
                  <span className="nav-label relative z-10 text-foreground">{label}</span>
                  {selected === href && (
                    <motion.span
                      aria-hidden="true"
                      className="nav-selection pointer-events-none absolute inset-x-0 inset-y-1.5 rounded-full bg-electric-lime"
                      layoutId={reduceMotion ? undefined : "navigation-selected-tab"}
                      transition={{ duration: reduceMotion ? 0 : 0.14, ease: [0.25, 0.1, 0.25, 1] }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-start-2 row-start-1 justify-self-end sm:col-start-3"><ThemeToggle /></div>
      </Container>
    </header>
  );
}
