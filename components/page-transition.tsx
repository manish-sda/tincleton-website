"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, ViewTransition, type ReactNode } from "react";

/** Fades the old page out and the new one in. Browsers without support simply switch pages. */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

/** Thin bar at the top that shows a page is loading, then completes when it arrives. */
export function NavProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const current = useRef(pathname);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {

      const a = (e.target as Element).closest("a");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const url = new URL(a.href, location.href);
      if (!url.protocol.startsWith("http") || (url.origin === location.origin && url.pathname === location.pathname)) return;
      setState("loading");
    };
    // Coming back with the browser's Back button must not leave the bar stuck.
    const reset = () => setState("idle");
    document.addEventListener("click", onClick, true);
    window.addEventListener("pageshow", reset);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", reset);
    };
  }, []);

  useEffect(() => {
    if (current.current === pathname) return;
    current.current = pathname;
    setState("done");
    const t = setTimeout(() => setState("idle"), 900);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] [view-transition-name:nav-progress]">
      <div
        className="h-full origin-left bg-sun"
        style={{
          transform: `scaleX(${state === "idle" ? 0 : state === "loading" ? 0.75 : 1})`,
          opacity: state === "loading" ? 1 : 0,
          transition: state === "idle" ? "none" : state === "loading" ? "transform 2.5s cubic-bezier(0.1, 0.7, 0.2, 1)" : "transform 350ms ease-out, opacity 400ms 450ms",
        }}
      />
    </div>
  );
}
