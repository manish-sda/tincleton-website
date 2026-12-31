"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Drifts its content gently as the section scrolls past. The parent must hide overflow. */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const frame = el?.parentElement;
    if (!el || !frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let shown = 0;
    let first = true;
    // Position runs from -1 (section entering from below) to 1 (leaving at the top).
    const tick = () => {
      const r = frame.getBoundingClientRect();
      const travel = window.innerHeight + r.height;
      const target = Math.max(-1, Math.min(1, 1 - (2 * r.bottom) / travel));
      shown = first ? target : shown + (target - shown) * 0.09;
      first = false;
      el.style.transform = `translate3d(0, ${(shown * 9).toFixed(3)}%, 0)`;
      raf = Math.abs(target - shown) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        first = true;
        wake();
        window.addEventListener("scroll", wake, { passive: true });
      } else {
        window.removeEventListener("scroll", wake);
      }
    });
    io.observe(frame);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="absolute inset-x-0 -inset-y-[12%] will-change-transform">{children}</div>;
}
