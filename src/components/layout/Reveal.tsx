"use client";

import { useEffect } from "react";

/**
 * Reveals every .rv element when it enters the screen. Without JavaScript nothing is hidden
 * (the .js class is set by an inline script), and with reduced motion everything shows at once.
 */
export function Reveal() {
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>(".rv")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 80}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
