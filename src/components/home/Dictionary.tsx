import { Eyebrow } from "@/components/ui/Eyebrow";
import { dictionary } from "@/lib/content/home";
import styles from "./Dictionary.module.css";

/** The same thing, another name: terms of the law and of AI side by side. */
export function Dictionary() {
  return (
    <section id="dicionario" data-nav="ideia" className="section tint-sm">
      <div className="wrap">
        <Eyebrow reveal>{dictionary.eyebrow}</Eyebrow>
        <h2 className="h2 rv">
          {dictionary.title[0]} <span className="dev">{dictionary.title[1]}</span>
        </h2>
        <dl className={`${styles.dict} rv`}>
          {dictionary.terms.map((t) => (
            <div key={t.law} className={styles.term}>
              <dt className={styles.law}>{t.law}</dt>
              <dd className={styles.wire} aria-hidden="true" />
              <dd className={styles.dev}>{t.dev}</dd>
              <dd className={styles.why}>{t.why}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
