"use client";

import { useAnimate } from "motion/react";
import { usePathname } from "next/navigation";
import { useLayoutEffect, type ReactNode } from "react";
import { useRouteEntry } from "./transition-status";

export function PageTransition({ children }: { children: ReactNode }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const pathname = usePathname();
  const beginEntry = useRouteEntry();

  useLayoutEffect(() => {
    const page = scope.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!page) return;

    const finish = beginEntry?.(pathname, !preference.matches && !document.hidden);
    if (!finish) return;

    const windows = pathname === "/projects"
      ? Array.from(page.querySelectorAll<HTMLElement>("[data-project-entry]"))
      : [];
    const ease = [0.22, 1, 0.36, 1] as const;
    const animations = [
      animate(page, { opacity: [0.75, 1], transform: ["translateY(3px) scale(0.99)", "translateY(0px) scale(1)"] }, { duration: 0.12, ease }),
      ...windows.map((window, index) =>
        animate(window, { opacity: [0.75, 1], transform: ["translateY(2px)", "translateY(0px)"] }, { duration: 0.1, delay: index * 0.02, ease }),
      ),
    ];

    let stopped = false;
    let cleanupFrame: number | undefined;

    function complete() {
      // Clear the transforms so the settled page keeps its normal positioning.
      [page, ...windows].forEach((element) => {
        element?.style.removeProperty("opacity");
        element?.style.removeProperty("transform");
      });
      finish?.();
    }

    function stop() {
      if (stopped) return;
      stopped = true;
      if (cleanupFrame !== undefined) cancelAnimationFrame(cleanupFrame);
      animations.forEach((animation) => animation.stop());
      complete();
    }

    function handlePreferenceChange(event: MediaQueryListEvent) {
      if (event.matches) stop();
    }

    function handleVisibilityChange() {
      if (document.hidden) stop();
    }

    void Promise.all(animations).then(() => {
      if (!stopped) cleanupFrame = requestAnimationFrame(complete);
    });
    preference.addEventListener("change", handlePreferenceChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      preference.removeEventListener("change", handlePreferenceChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      stop();
    };
  }, [animate, beginEntry, pathname, scope]);

  return (
    <div ref={scope} data-page-transition className="relative isolate flex flex-1 flex-col origin-top">
      {children}
    </div>
  );
}
