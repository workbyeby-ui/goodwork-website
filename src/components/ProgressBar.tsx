"use client";

import { useEffect, useRef } from "react";

export default function ProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const bar = barRef.current;
        if (bar) {
          const doc = document.documentElement;
          const scrollable = doc.scrollHeight - doc.clientHeight;
          const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
          bar.style.width = pct + "%";
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed left-0 top-0 z-80 h-[2px] w-0 bg-gold"
      style={{ zIndex: 80 }}
    />
  );
}
