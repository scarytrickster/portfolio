"use client";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useId, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const iconSize = 24;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const reduceMotion = useReducedMotion();
  const tooltip = useId();
  const [mouseHovered, setMouseHovered] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const ready = hydrated && resolvedTheme !== undefined;
  const Icon = resolvedTheme === "dark" ? Sun : Moon;

  useEffect(() => {
    if (!mouseHovered) return;

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setDismissed(true);
    }

    window.addEventListener("keydown", dismissOnEscape);
    return () => window.removeEventListener("keydown", dismissOnEscape);
  }, [mouseHovered]);

  return (
    <div
      className="retro-tooltip-anchor"
      data-mouse-hovered={mouseHovered}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setMouseHovered(true);
          setDismissed(false);
        }
      }}
      onPointerLeave={() => {
        setMouseHovered(false);
        setDismissed(false);
      }}
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse") setMouseHovered(false);
      }}
      onBlur={() => setDismissed(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setDismissed(true);
      }}
    >
      <motion.button
        type="button"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        aria-label="Toggle light and dark theme"
        aria-describedby={tooltip}
        className="grid size-11 place-items-center text-foreground"
        whileHover={reduceMotion ? undefined : "hover"}
        whileTap={reduceMotion ? undefined : "press"}
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none relative grid size-6 place-items-center"
          variants={{ hover: { scale: 1.1, rotate: 7 }, press: { scale: 0.9, rotate: 0 } }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        >
          {ready ? (
            <AnimatePresence initial={false}>
              <motion.span
                key={resolvedTheme}
                className="absolute inset-0"
                initial={reduceMotion ? false : { opacity: 0, rotate: 90, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, rotate: -90, scale: 0.85 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeInOut" }}
              >
                <Icon size={iconSize} />
              </motion.span>
            </AnimatePresence>
          ) : (
            <>
              <Moon className="theme-moon" size={iconSize} />
              <Sun className="theme-sun" size={iconSize} />
            </>
          )}
        </motion.span>
      </motion.button>
      <span id={tooltip} role="tooltip" className="retro-tooltip" data-dismissed={dismissed}>Switch theme</span>
    </div>
  );
}
