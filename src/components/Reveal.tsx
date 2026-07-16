"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Reveal({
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
      el.style.transform = "none";
      el.style.opacity = "1";
      return;
    }
    el.style.transform = "translateY(14px)";
    el.style.opacity = "0";
    el.style.transition = "transform .6s cubic-bezier(.2,.7,.2,1), opacity .6s ease-out";
    el.style.transitionDelay = delay + "ms";
    const settle = () => {
      el.style.transform = "none";
      el.style.opacity = "1";
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            settle();
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    const fallback = setTimeout(settle, 2000 + delay);
    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
