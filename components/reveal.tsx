"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades content up as it scrolls into view. `order` staggers neighbours so they arrive one by one.
 * The server always sends visible content, so search engines and visitors without scripts miss nothing.
 */
export function Reveal({ as: Tag = "div", order = 0, step = 130, className = "", children }: {
  as?: "div" | "li"; order?: number; step?: number; className?: string; children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"plain" | "hidden" | "shown">("plain");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only hide what is still below the screen, so nothing visible ever blinks out.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("hidden");
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setState("shown");
      io.disconnect();
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={className}
      style={state === "plain" ? undefined : {
        opacity: state === "hidden" ? 0 : 1,
        translate: state === "hidden" ? "0 36px" : "0 0",
        // No transition while hiding, or content would visibly fade away first.
        transition: state === "hidden" ? "none" : `opacity 900ms var(--ease-soft) ${order * step}ms, translate 900ms var(--ease-soft) ${order * step}ms, border-color 450ms, box-shadow 450ms`,
      }}
    >
      {children}
    </Tag>
  );
}
