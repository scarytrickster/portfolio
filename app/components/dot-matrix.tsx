"use client";

import { useEffect, useRef } from "react";

const spacing = 16;
const offset = 8;
const radius = 72;

export function DotMatrix() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = ref.current;
    const drawingContext = element?.getContext("2d");
    const region = element?.closest("main");
    if (!element || !drawingContext || !region) return;
    const canvas = element;
    const context = drawingContext;

    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame: number | undefined;
    let pointer: { x: number; y: number } | undefined;
    let position: { x: number; y: number } | undefined;
    let previous: { x: number; y: number } | undefined;
    let opacity = 0;

    function reset() {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      pointer = position = previous = undefined;
      opacity = 0;
      context.clearRect(0, 0, canvas.width, canvas.height);
    }

    function draw() {
      frame = undefined;
      const rect = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(rect.width * scale);
      const height = Math.round(rect.height * scale);
      if (width !== canvas.width || height !== canvas.height) {
        canvas.width = width;
        canvas.height = height;
        previous = undefined;
      }
      context.setTransform(scale, 0, 0, scale, 0, 0);
      if (previous) context.clearRect(previous.x - radius - 2, previous.y - radius - 2, 2 * radius + 4, 2 * radius + 4);

      const target = pointer && { x: pointer.x - rect.left, y: pointer.y - rect.top };
      const inside = target && target.x >= 0 && target.y >= 0 && target.x <= rect.width && target.y <= rect.height;
      opacity += ((inside ? 1 : 0) - opacity) * 0.25;
      if (inside) {
        position ??= target;
        position = { x: position.x + (target.x - position.x) * 0.38, y: position.y + (target.y - position.y) * 0.38 };
      }
      if (!position || opacity < 0.015) {
        previous = position = undefined;
        opacity = 0;
        return;
      }

      const { x, y } = position;
      context.fillStyle = getComputedStyle(canvas).color;
      for (let dotX = Math.ceil((x - radius - offset) / spacing) * spacing + offset; dotX <= x + radius; dotX += spacing) {
        for (let dotY = Math.ceil((y - radius - offset) / spacing) * spacing + offset; dotY <= y + radius; dotY += spacing) {
          const strength = Math.max(0, 1 - Math.hypot(dotX - x, dotY - y) / radius);
          if (!strength) continue;
          context.globalAlpha = strength * opacity * 0.32;
          context.beginPath();
          context.arc(dotX, dotY, 0.85 + strength * opacity * 0.9, 0, Math.PI * 2);
          context.fill();
        }
      }
      previous = position;
      if (!inside || opacity < 0.985 || Math.hypot(target.x - x, target.y - y) > 0.5) schedule();
    }

    function schedule() {
      if (frame === undefined && media.matches && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !media.matches || document.hidden) return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function leave() {
      pointer = undefined;
      if (position) schedule();
    }

    function refresh() {
      if (pointer || position) schedule();
    }

    const observer = new MutationObserver(refresh);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    region.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", refresh, { passive: true });
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("blur", reset);
    region.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", reset);
    media.addEventListener("change", reset);

    return () => {
      reset();
      observer.disconnect();
      region.removeEventListener("pointermove", move);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("blur", reset);
      region.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", reset);
      media.removeEventListener("change", reset);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 size-full text-foreground" />;
}
