"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { CodeTokens, WindowDots } from "@/components/ui/Code";
import { Icon } from "@/components/ui/Icon";
import { hero } from "@/lib/content/home";
import { author } from "@/lib/site";
import { clamp, CURTAIN_KEYS, curtainAt } from "@/lib/ui/motion";
import styles from "./Hero.module.css";

const VERTICAL = "(max-width: 760px)";

/**
 * Opening: the lawyer on one side, a code editor on the other, and a curtain between them.
 * Desktop: vertical curtain dragged sideways. Phone: horizontal curtain, only the handle drags.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [x, setX] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [typed, setTyped] = useState(false);
  const touched = useRef(false);

  const pointTo = (e: PointerEvent) => {
    const r = root.current!.getBoundingClientRect();
    const vertical = window.matchMedia(VERTICAL).matches;
    const v = vertical ? ((e.clientY - r.top) / r.height) * 100 : ((e.clientX - r.left) / r.width) * 100;
    setX(clamp(v, 0, 100));
  };

  // opening sweep and the editor lines appearing one by one
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raf = requestAnimationFrame(() => {
      setTyped(true);
      if (!reduce) setX(100);
    });
    if (reduce) return () => cancelAnimationFrame(raf);
    let frame = 0;
    const start = window.setTimeout(() => {
      const t0 = performance.now();
      const end = CURTAIN_KEYS[CURTAIN_KEYS.length - 1]![0];
      const run = (now: number) => {
        if (touched.current) return;
        const t = now - t0;
        setX(curtainAt(t));
        if (t < end) frame = requestAnimationFrame(run);
      };
      frame = requestAnimationFrame(run);
    }, 500);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frame);
      window.clearTimeout(start);
    };
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    touched.current = true;
    const vertical = window.matchMedia(VERTICAL).matches;
    // on phones only the handle drags; the rest of the screen keeps scrolling the page
    if (vertical && !(e.target as Element).closest("[data-handle]")) return;
    setDragging(true);
    pointTo(e);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (dragging || (e.pointerType === "mouse" && touched.current)) pointTo(e);
  };

  const stop = () => setDragging(false);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    touched.current = true;
    const step = e.shiftKey ? 20 : 5;
    const map: Record<string, number> = {
      ArrowLeft: x - step,
      ArrowUp: x - step,
      ArrowRight: x + step,
      ArrowDown: x + step,
      Home: 0,
      End: 100,
    };
    const next = map[e.key];
    if (next !== undefined) {
      setX(clamp(next, 0, 100));
      e.preventDefault();
    }
  };

  return (
    <section
      ref={root}
      id="topo"
      data-nav="inicio"
      aria-label="Abertura"
      className={`${styles.hero}${dragging ? ` ${styles.drag}` : ""}`}
      style={{ "--x": `${x}%` } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      onMouseEnter={() => {
        touched.current = true;
      }}
    >
      <div className={`${styles.side} ${styles.law}`}>
        <div className="wrap">
          <p className={styles.eyebrowLaw}>{hero.lawEyebrow}</p>
          <h1 className={styles.title}>
            {hero.title[0]}
            <br />
            {hero.title[1]} <em>{hero.title[2]}</em>
            <br />
            <em>{hero.title[3]}</em>
          </h1>
          <p className={styles.who}>
            <span>{author.name}</span>
            <span>Advogado</span>
            <span>{author.oab}</span>
          </p>
        </div>
      </div>

      <div className={`${styles.side} ${styles.code}`} aria-hidden="true">
        <div className={`wrap ${styles.codeWrap}`}>
          <div className={styles.codeCol}>
            <p className={styles.eyebrowDev}>{hero.devEyebrow}</p>
            <div className={styles.editor}>
              <div className={styles.bar}>
                <WindowDots className={styles.dots} />
                <span className={styles.tab}>{hero.file}</span>
                <span className={styles.meta}>{hero.fileMeta}</span>
              </div>
              <div className={`${styles.body}${typed ? ` ${styles.typed}` : ""}`}>
                <span className={styles.gutter}>{hero.code.map((_, i) => `${i + 1}\n`).join("")}</span>
                <span className={styles.src}>
                  {hero.code.map((line, i) => (
                    <span key={i} className={styles.line} style={{ transitionDelay: `${300 + i * 110}ms` }}>
                      {line ? <CodeTokens line={line} /> : " "}
                      {i === hero.code.length - 1 && <span className={styles.caret} />}
                    </span>
                  ))}
                </span>
              </div>
            </div>
            <p className={styles.chips}>
              {hero.devChips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </p>
          </div>
        </div>
      </div>

      <div className={styles.divider} aria-hidden="true" />
      <button
        type="button"
        data-handle=""
        className={styles.handle}
        role="slider"
        aria-label={hero.handleLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(x)}
        onKeyDown={onKeyDown}
      >
        <Icon name="leftRight" className={styles.handleIcon} />
      </button>
      <p className={styles.hint}>
        <span>
          <Icon name="leftRight" size={15} />
          {hero.hint}
        </span>
      </p>
    </section>
  );
}
