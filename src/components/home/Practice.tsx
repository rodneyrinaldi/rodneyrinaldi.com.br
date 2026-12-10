"use client";

import { Fragment, useRef, useState, type KeyboardEvent } from "react";
import { CodeTokens, WindowDots } from "@/components/ui/Code";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { practice, type RuleExample } from "@/lib/content/home";
import { useHydrated } from "@/lib/ui/useHydrated";
import { AnonymizeTool, VoteTool } from "./RuleTools";
import styles from "./Practice.module.css";

/** One rule, two languages: an article of the Constitution beside the code that does the same thing. */
export function Practice() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Without JavaScript every example is shown one after the other; with it, as tabs.
  const enhanced = useHydrated();

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = practice.examples.length;
    const next = (i + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
    setCurrent(next);
    tabs.current[next]?.focus();
    e.preventDefault();
  };

  return (
    <section id="regras" data-nav="ideia" className={`section ${styles.practice}`}>
      <div className="wrap">
        <Eyebrow reveal>{practice.eyebrow}</Eyebrow>
        <h2 className="h2 rv">
          {practice.title[0]} <span className="law">{practice.title[1]}</span>{" "}
          <span className="dev">{practice.title[2]}</span>
        </h2>
        <p className="lead rv">{practice.lead}</p>

        {enhanced && (
          <div className={styles.tabs} role="tablist" aria-label="Exemplos">
            {practice.examples.map((ex, i) => (
              <button
                key={ex.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${ex.id}`}
                aria-controls={`painel-${ex.id}`}
                aria-selected={i === current}
                tabIndex={i === current ? 0 : -1}
                className={styles.tab}
                onClick={() => setCurrent(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {ex.tab}
              </button>
            ))}
          </div>
        )}

        {practice.examples.map((ex, i) => (
          <div
            key={ex.id}
            id={`painel-${ex.id}`}
            role={enhanced ? "tabpanel" : undefined}
            aria-labelledby={enhanced ? `tab-${ex.id}` : undefined}
            hidden={enhanced && i !== current}
            className={styles.panel}
          >
            <Example example={ex} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Example({ example: ex }: { example: RuleExample }) {
  // hover shows the pair; a click pins it (useful on touch screens)
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const hot = hover ?? pinned;
  const bind = (key?: string) =>
    key
      ? {
          "data-k": key,
          onMouseEnter: () => setHover(key),
          onMouseLeave: () => setHover(null),
          onClick: () => setPinned((p) => (p === key ? null : key)),
        }
      : {};

  return (
    <>
      <div className={styles.duo}>
        <div className={`${styles.pane} ${styles.law}`}>
          <div className={styles.head}>
            <span>{ex.source}</span>
            <span>{ex.sourceMeta}</span>
          </div>
          <p className={styles.text}>
            <span className={styles.article}>{ex.article}</span>{" "}
            {ex.law.map((piece, i) => (
              <Fragment key={i}>
                {piece.key ? (
                  <span
                    {...bind(piece.key)}
                    className={`${styles.pair}${hot === piece.key ? ` ${styles.hot}` : ""}`}
                  >
                    {piece.text}
                  </span>
                ) : (
                  piece.text
                )}
                {piece.br ? <br /> : " "}
              </Fragment>
            ))}
          </p>
        </div>
        <div className={`${styles.pane} ${styles.code}`}>
          <div className={styles.head}>
            <WindowDots className={styles.dots} />
            <span>{ex.file}</span>
          </div>
          <pre className={styles.pre} tabIndex={0} aria-label={`Código: ${ex.file}`}>
            <code>
              {ex.code.map((line, i) => (
                <span
                  key={i}
                  {...bind(line.key)}
                  className={`${styles.ln}${line.key ? ` ${styles.pair}` : ""}${line.key && hot === line.key ? ` ${styles.hot}` : ""}`}
                >
                  {line.code ? <CodeTokens line={line.code} /> : " "}
                </span>
              ))}
            </code>
          </pre>
          {ex.tool === "anonymize" && <AnonymizeTool />}
          {ex.tool === "vote" && <VoteTool />}
        </div>
      </div>
      <p className={styles.note}>
        <Icon name="info" size={15} />
        {ex.note}
      </p>
    </>
  );
}
