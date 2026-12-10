"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { drawBackgroundWaves, prepareCanvas, type Wave, waveDuration } from "./liquid-canvas";

const subscribers = new Set<(pointer: { x: number; y: number } | null) => void>();

export function subscribeLiquidPointer(listener: (pointer: { x: number; y: number } | null) => void) {
  subscribers.add(listener);
  return () => { subscribers.delete(listener); };
}

const surfaceSelector = [
  ".portfolio-nav", ".app-shell footer", ".retro-window", ".window-title-bar", ".workflow-preview",
  ".education-panel", ".skill-card", ".mascot-panel", ".home-exploring li", ".contact-email-panel",
  ".contact-socials", ".contact-card-header", ".retro-button", ".quick-link", ".availability-label", ".hero-highlight",
  "main :is(h1,h2,h3,p,dd,dt,figcaption)",
].join(",");

export function LiquidSurface() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = usePathname();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const layer = canvas;
    const ctx = context;
    const media = window.matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const root = document.documentElement;
    const waves: Wave[] = [];
    let frame = 0;
    let pointer: { x: number; y: number; changed: boolean } | null = null;
    let previous: { x: number; y: number; time: number } | null = null;
    let lastWave = -Infinity;
    let active: HTMLElement | null = null;
    let magnetic: HTMLElement | null = null;
    let background: HTMLCanvasElement | null = null;

    function releaseMagnet() {
      magnetic?.style.removeProperty("--magnet-x");
      magnetic?.style.removeProperty("--magnet-y");
      magnetic = null;
    }

    function setSurface(element: HTMLElement | null) {
      if (active === element) return;
      active?.removeAttribute("data-liquid-active");
      active = element;
      if (!active) return;
      const kind = active.matches(".retro-button,.retro-window,.mascot-panel,.education-panel,.skill-card,.home-exploring li,.contact-email-panel,.contact-socials,.availability-label")
        ? "frame"
        : active.matches("h1,h2,h3,p,dd,dt,figcaption,.hero-highlight") ? "text" : "surface";
      active.dataset.liquidKind = kind;
      active.setAttribute("data-liquid-active", "");
    }

    function updatePointer(now: number) {
      if (!pointer) return;
      const { x, y, changed } = pointer;
      pointer.changed = false;
      const hit = document.elementFromPoint(x, y);
      const overThemeToggle = root.dataset.theme !== "dark" && !!hit?.closest(".retro-tooltip-anchor");
      const surface = overThemeToggle ? null : hit?.closest<HTMLElement>(surfaceSelector) ?? null;
      setSurface(surface);
      if (surface) {
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty("--liquid-x", x - rect.left + "px");
        surface.style.setProperty("--liquid-y", y - rect.top + "px");
      }
      const button = hit?.closest<HTMLElement>(".retro-button:not(:disabled, [aria-disabled=true])") ?? null;
      if (magnetic !== button) releaseMagnet();
      if (button) {
        magnetic = button;
        const rect = button.getBoundingClientRect();
        const dx = (2 * (x - rect.left) / rect.width - 1) * 2.5;
        const dy = (2 * (y - rect.top) / rect.height - 1) * 2.5;
        const scale = Math.max(1, Math.hypot(dx, dy) / 2.5);
        button.style.setProperty("--magnet-x", dx / scale + "px");
        button.style.setProperty("--magnet-y", dy / scale + "px");
      }
      if (!changed) return;
      subscribers.forEach((listener) => listener({ x, y }));
      const distance = previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
      const speed = previous ? distance / Math.max(12, now - previous.time) : 0;
      if (!overThemeToggle && (!previous || distance > 0) && now - lastWave >= 46) {
        if (waves.length === 9) waves.shift();
        const strength = Math.min(1, speed / 1.5);
        waves.push({ x, y, start: now, strength });
        lastWave = now;
      }
      previous = { x, y, time: now };
    }

    function draw(now: number) {
      frame = 0;
      if (pointer?.changed) updatePointer(now);
      while (waves[0] && now - waves[0].start >= waveDuration) waves.shift();
      const dark = root.dataset.theme === "dark";
      prepareCanvas(layer, ctx, root.clientWidth, window.innerHeight);
      ctx.strokeStyle = dark ? "#c6f650" : "#000000";
      for (const { x, y, start, strength } of waves) {
        const age = (now - start) / waveDuration;
        const radius = 7 + (37 + 22 * strength) * (1 - (1 - age) ** 1.5);
        ctx.globalAlpha = (dark ? .115 : .09) * (1 - age) ** 1.5 * (.52 + .48 * strength);
        ctx.lineWidth = 2.4 - age;
        ctx.beginPath();
        ctx.ellipse(x, y, radius, radius * .81, -.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha *= .42;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(x, y, radius * .81, radius * .66, -.18, 0, Math.PI * 2);
        ctx.stroke();
      }
      background = document.querySelector("[data-liquid-pattern]");
      if (background) drawBackgroundWaves(background, waves, now, dark);
      if (waves.length) schedule();
    }

    function schedule() {
      if (!frame && media.matches && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !media.matches || document.hidden) return;
      pointer = { x: event.clientX, y: event.clientY, changed: true };
      schedule();
    }

    function leave() {
      pointer = previous = null;
      setSurface(null);
      releaseMagnet();
      subscribers.forEach((listener) => listener(null));
    }

    function reset() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      waves.length = 0;
      lastWave = -Infinity;
      leave();
      ctx.clearRect(0, 0, layer.width, layer.height);
      if (background) background.width = 1;
    }

    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    media.addEventListener("change", reset);
    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
      media.removeEventListener("change", reset);
    };
  }, [path]);

  return <canvas ref={ref} className="liquid-waves" aria-hidden="true" width={1} height={1} />;
}
