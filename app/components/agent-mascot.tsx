"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AgentArtwork } from "./agent-artwork";
import { subscribeLiquidPointer } from "./liquid-surface";

const online = "AGENT_01 — ONLINE";
const reactions = [
  "AGENT_01 — HELLO, HUMAN!",
  "AGENT_01 — READY TO BUILD!",
  "AGENT_01 — THINKING...",
  "AGENT_01 — HAPPY TO SEE YOU!",
  "AGENT_01 — SYSTEM OPERATIONAL",
];

export function AgentMascot() {
  const dots = useId();
  const button = useRef<HTMLButtonElement>(null);
  const reactionTimer = useRef<number | undefined>(undefined);
  const nextReaction = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [reaction, setReaction] = useState<string>();

  useEffect(() => {
    const element = button.current;
    if (!element) return;
    const eyes = element.querySelectorAll(".agent-eye");
    const pupils = element.querySelectorAll<SVGElement>(".agent-pupil");
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let blinkTimer: number | undefined;
    let doubleTimer: number | undefined;
    let animations: Animation[] = [];

    function canAnimate() {
      return media.matches && !document.hidden;
    }

    function blink() {
      animations = Array.from(eyes, (eye) => eye.animate(
        [{ transform: "scaleY(1)" }, { transform: "scaleY(.12)", offset: 0.47 }, { transform: "scaleY(1)" }],
        { duration: 140, easing: "ease-in-out" },
      ));
    }

    function scheduleBlink() {
      if (!canAnimate()) return;
      blinkTimer = window.setTimeout(() => {
        if (!canAnimate()) return;
        blink();
        if (Math.random() < 0.18) doubleTimer = window.setTimeout(() => { if (canAnimate()) blink(); }, 210);
        scheduleBlink();
      }, 1800 + Math.random() * 1200);
    }

    function resetEyes() {
      pupils.forEach((pupil) => { pupil.style.removeProperty("transform"); });
    }

    function resetAnimation() {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(doubleTimer);
      animations.forEach((animation) => animation.cancel());
      resetEyes();
      scheduleBlink();
    }

    const unsubscribe = subscribeLiquidPointer((pointer) => {
      if (!pointer) { resetEyes(); return; }
      if (!canAnimate()) return;
      pupils.forEach((pupil) => {
        const eye = pupil.parentElement?.firstElementChild?.getBoundingClientRect();
        if (!eye) return;
        const dx = pointer.x - eye.left - eye.width / 2;
        const dy = pointer.y - eye.top - eye.height / 2;
        const divisor = Math.max(50, Math.hypot(dx, dy));
        // The original pupil is offset from the center of the white ellipse.
        const x = 4 + 4 * dx / divisor;
        const y = -2 + 4 * dy / divisor;
        const boundary = Math.max(1, Math.hypot(x / 5.5, y / 7.5));
        const moveX = x / boundary - 4;
        const moveY = y / boundary + 2;
        const limit = Math.max(1, Math.hypot(moveX, moveY) / 4);
        pupil.style.transform = `translate(${moveX / limit}px, ${moveY / limit}px)`;
      });
    });

    scheduleBlink();
    document.addEventListener("visibilitychange", resetAnimation);
    media.addEventListener("change", resetAnimation);

    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(doubleTimer);
      window.clearTimeout(reactionTimer.current);
      animations.forEach((animation) => animation.cancel());
      resetEyes();
      unsubscribe();
      document.removeEventListener("visibilitychange", resetAnimation);
      media.removeEventListener("change", resetAnimation);
    };
  }, []);

  function react() {
    setHovered(false);
    setReaction(reactions[nextReaction.current]);
    nextReaction.current = (nextReaction.current + 1) % reactions.length;
    window.clearTimeout(reactionTimer.current);
    reactionTimer.current = window.setTimeout(() => setReaction(undefined), 2000);
  }

  return (
    <figure className="mascot-panel grid min-w-0 justify-items-center gap-1">
      <button
        ref={button}
        type="button"
        aria-label="Interact with Agent_01"
        className="hero-agent agent-control"
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onClick={react}
      >
        <AgentArtwork dots={dots} />
      </button>
      <figcaption className="agent-status grid rounded-full border border-divider bg-background font-mono px-3 py-1 text-center text-xs font-medium tracking-[.12em]">
        {reactions.map((message) => <span key={message} aria-hidden="true" className="invisible col-start-1 row-start-1">{message}</span>)}
        <span role="status" className="col-start-1 row-start-1">{reaction ?? (hovered ? reactions[0] : online)}</span>
      </figcaption>
    </figure>
  );
}
