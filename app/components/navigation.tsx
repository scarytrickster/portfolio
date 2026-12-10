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
    <header className="relative z-10 bg-title-bar">
      <Container className="grid grid-cols-[1fr_auto] items-center gap-x-4 max-sm:w-[calc(100%-2rem)] sm:min-h-[50px] sm:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="col-start-1 row-start-1 flex min-h-11 w-fit items-center gap-2 text-base font-semibold">
          <AgentIcon />{name}
        </Link>
        <nav aria-label="Primary" className="col-span-2 col-start-1 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1" onPointerLeave={() => setHovered(null)}>
          <ul className="grid grid-cols-4 sm:flex sm:flex-wrap sm:justify-start sm:gap-x-3">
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
                  className="relative flex min-h-11 min-w-11 items-center justify-center px-1 text-[0.9375rem] font-medium sm:px-2 sm:text-base text-secondary transition-colors duration-200 hover:text-foreground focus-visible:text-foreground aria-[current=page]:text-foreground motion-reduce:transition-none sm:min-h-[50px]"
                >
                  <span className="relative z-10 text-foreground">{label}</span>
                  {selected === href && (
                    <motion.span
                      aria-hidden="true"
                      className="nav-selection pointer-events-none absolute inset-x-1 inset-y-1.5 sm:inset-x-0 border-2 border-divider bg-background"
                      layoutId={reduceMotion ? undefined : "navigation-selected-tab"}
                      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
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
