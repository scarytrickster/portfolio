"use client";

import { useEffect } from "react";

const buttonSelector = ".retro-button:not(:disabled):not([aria-disabled='true'])";

export function MagneticButtons() {
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame: number | undefined;
    let pointer: PointerEvent | undefined;
    let magnetic: HTMLElement | null = null;

    function releaseButton() {
      magnetic?.style.removeProperty("--magnet-x");
      magnetic?.style.removeProperty("--magnet-y");
      magnetic = null;
    }

    function reset() {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      pointer = undefined;
      releaseButton();
    }

    function update() {
      frame = undefined;
      if (!pointer || !media.matches || document.hidden) return;

      const { clientX: x, clientY: y } = pointer;
      const button = document.elementFromPoint(x, y)?.closest<HTMLElement>(buttonSelector);
      if (button !== magnetic) releaseButton();
      if (!button) return;

      magnetic = button;
      const rect = button.getBoundingClientRect();
      const dx = (2 * (x - rect.left) / rect.width - 1) * 4;
      const dy = (2 * (y - rect.top) / rect.height - 1) * 4;
      const scale = 1 / Math.max(1, Math.hypot(dx, dy) / 4);
      button.style.setProperty("--magnet-x", `${dx * scale}px`);
      button.style.setProperty("--magnet-y", `${dy * scale}px`);
    }

    function schedule() {
      if (pointer && frame === undefined && media.matches && !document.hidden) frame = requestAnimationFrame(update);
    }

    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== "mouse") return;
      pointer = event;
      if (magnetic || (event.target instanceof Element && event.target.closest(buttonSelector))) schedule();
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("blur", reset);
    document.documentElement.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", reset);
    media.addEventListener("change", reset);

    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("blur", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", reset);
      media.removeEventListener("change", reset);
    };
  }, []);

  return null;
}
