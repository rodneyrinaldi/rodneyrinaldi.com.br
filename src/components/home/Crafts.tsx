import { ArrowButton } from "@/components/ui/ArrowButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { crafts } from "@/lib/content/home";
import { bare } from "@/lib/site";
import styles from "./Crafts.module.css";

/** Two crafts, one person: a door to the law office and one to development, and their sum. */
export function Crafts() {
  const { law, dev, sum } = crafts;
  return (
    <section id="oficios" data-nav="oficios" className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Eyebrow reveal>{crafts.eyebrow}</Eyebrow>
        <h2 className="h2 rv">{crafts.title}</h2>
        <div className={styles.two}>
          <a className={`${styles.card} ${styles.law} rv`} href={law.href} rel="noopener">
            <div>
              <Eyebrow variant="light">{law.eyebrow}</Eyebrow>
              <h3>{law.title}</h3>
              <p className={styles.text}>{law.text}</p>
              <ul>
                {law.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className={styles.go}>
              <span>{bare(law.href)}</span>
              <ArrowButton />
            </div>
          </a>
          <a className={`${styles.card} ${styles.dev} rv`} href={dev.href} rel="noopener">
            <div>
              <Eyebrow variant="dark">{dev.eyebrow}</Eyebrow>
              <h3>{dev.title}</h3>
              <p className={styles.text}>{dev.text}</p>
              <ul>
                {dev.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className={styles.go}>
              <span>{bare(dev.href)}</span>
              <ArrowButton tone="green" />
            </div>
          </a>
        </div>
        <a className={`${styles.sum} rv`} href="#case">
          <span className={styles.eq}>
            <em>{sum.law}</em>
            <b>+</b>
            <code>{sum.dev}</code>
            <b>=</b>
            <span>{sum.result}</span>
            <small>{sum.note}</small>
          </span>
          <ArrowButton tone="yellow" />
        </a>
      </div>
    </section>
  );
}
