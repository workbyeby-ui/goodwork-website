"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ClipReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      el.style.clipPath = "inset(0 0 0% 0)";
      return;
    }
    el.style.clipPath = "inset(0 0 100% 0)";
    el.style.transition = "clip-path .9s cubic-bezier(.2,.7,.2,1)";
    el.style.transitionDelay = delay + "ms";
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.style.clipPath = "inset(0 0 0% 0)";
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
