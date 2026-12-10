"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { nav, type NavKey } from "@/lib/site";
import { activeFold } from "@/lib/ui/folds";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

/** Fixed header. The menu follows the reading: the item of the fold on screen is highlighted. */
export function Header() {
  const [active, setActive] = useState<NavKey | null>("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);
  const links = useRef(new Map<NavKey, HTMLAnchorElement>());
  const lockUntil = useRef(0);

  const measure = useCallback((key: NavKey | null) => {
    const a = key ? links.current.get(key) : undefined;
    setIndicator(a ? { x: a.offsetLeft, w: a.offsetWidth } : null);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (performance.now() < lockUntil.current) return;
      const folds = [...document.querySelectorAll<HTMLElement>("main [data-nav]")].map((el) => ({
        key: el.dataset.nav ?? "",
        top: el.getBoundingClientRect().top,
      }));
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const key = activeFold(folds, window.innerHeight * 0.4, atBottom) as NavKey | null;
      setActive(key);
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

  useEffect(() => {
    measure(active);
    const onResize = () => measure(active);
    window.addEventListener("resize", onResize);
    // fonts change the width of the labels once they load
    document.fonts?.ready.then(onResize).catch(() => {});
    return () => window.removeEventListener("resize", onResize);
  }, [active, measure]);

  return (
    <header className={`${styles.header}${scrolled ? ` ${styles.scrolled}` : ""}`}>
      <div className={`wrap ${styles.bar}`}>
        <Logo />
        <nav className={styles.nav} aria-label="Principal">
          <span
            className={styles.indicator}
            aria-hidden="true"
            style={
              indicator
                ? { width: indicator.w, transform: `translateX(${indicator.x}px)`, opacity: 1 }
                : undefined
            }
          />
          {nav.map((item) => (
            <a
              key={item.key}
              href={item.href}
              data-nav-link={item.key}
              ref={(el) => {
                if (el) links.current.set(item.key, el);
                else links.current.delete(item.key);
              }}
              className={item.key === active ? styles.on : undefined}
              aria-current={item.key === active ? "true" : undefined}
              onClick={() => {
                setActive(item.key);
                lockUntil.current = performance.now() + 900;
              }}
            >
              <Icon name={item.icon} className={styles.icon} />
              {item.short ? (
                <>
                  <span className={styles.long}>{item.label}</span>
                  <span className={styles.short}>{item.short}</span>
                </>
              ) : (
                <span>{item.label}</span>
              )}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
