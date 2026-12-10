"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { idea } from "@/lib/content/home";
import { clamp, smooth } from "@/lib/ui/motion";
import styles from "./Flow.module.css";

/** Two lines, law and technology, drawn with the scroll; they meet and arrive at the case. */
export function Flow() {
  const root = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = root.current?.getBoundingClientRect();
      if (r) setP(smooth((window.innerHeight * 0.9 - r.top) / (window.innerHeight * 0.55)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const first = clamp(p / 0.6, 0, 1);
  const second = clamp((p - 0.6) / 0.4, 0, 1);
  const draw = (v: number) => ({ strokeDasharray: 100, strokeDashoffset: 100 - v * 100 });

  return (
    <div ref={root} className={`${styles.flow}${p >= 1 ? ` ${styles.done}` : ""}`}>
      <svg viewBox="0 0 1000 240" aria-hidden="true">
        <defs>
          <linearGradient id="flow-main" x1="0" x2="1">
            <stop offset="0" stopColor="var(--blue)" />
            <stop offset=".6" stopColor="var(--green)" />
            <stop offset="1" stopColor="var(--yellow)" />
          </linearGradient>
        </defs>
        <path
          className={`${styles.base} ${styles.law}`}
          pathLength={100}
          d="M0 44C300 44 360 120 560 120"
          style={draw(first)}
        />
        <path
          className={`${styles.base} ${styles.dev}`}
          pathLength={100}
          d="M0 196C300 196 360 120 560 120"
          style={{ opacity: first, clipPath: `inset(0 ${100 - first * 100}% 0 0)` }}
        />
        <path
          className={`${styles.base} ${styles.main}`}
          pathLength={100}
          d="M560 120H990"
          style={draw(second)}
        />
        <path className={styles.pulse} pathLength={100} d="M0 44C300 44 360 120 560 120H990" />
        <path
          className={`${styles.pulse} ${styles.late}`}
          pathLength={100}
          d="M0 196C300 196 360 120 560 120H990"
        />
        <circle className={styles.node} cx="560" cy="120" r="9" fill="var(--green)" />
        <circle className={styles.node} cx="990" cy="120" r="12" fill="var(--yellow)" />
      </svg>
      <span className={`${styles.label} ${styles.a}`}>{idea.law}</span>
      <span className={`${styles.label} ${styles.b}`}>{idea.dev}</span>
      <span className={`${styles.label} ${styles.c}`}>
        <a href="#case">
          <Icon name="heart" />
          {idea.meet}
        </a>
        <small>{idea.meetNote}</small>
      </span>
    </div>
  );
}
