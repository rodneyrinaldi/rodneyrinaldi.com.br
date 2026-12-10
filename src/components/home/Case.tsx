import Image from "next/image";
import gameImage from "@/assets/case/jogue-jornadas.webp";
import comicsImage from "@/assets/case/responsavel-social.webp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { caseStudy } from "@/lib/content/home";
import { bare } from "@/lib/site";
import { Counter } from "./Counter";
import styles from "./Case.module.css";

/** The case: Responsável Social, where the two crafts become one project. */
export function Case() {
  const { equation, steps, result, comics, game, why } = caseStudy;
  return (
    <section id="case" data-nav="case" className={`section ${styles.case}`}>
      <div className={`wrap ${styles.inner}`}>
        <Eyebrow variant="social" reveal>
          <Icon name="heart" size={15} />
          {caseStudy.eyebrow}
        </Eyebrow>
        <h2 className={`h2 rv ${styles.title}`}>
          {caseStudy.title[0]} <span className="law">{caseStudy.title[1]}</span>
        </h2>
        <p className={`lead rv ${styles.lead}`}>{caseStudy.lead}</p>

        <p className={`${styles.equation} rv`}>
          <span className={styles.eqLaw}>{equation.law}</span>
          <b aria-label="mais">+</b>
          <span className={styles.eqDev}>{equation.dev}</span>
          <b aria-label="igual a">=</b>
          <span className={styles.eqResult}>
            <Icon name="heart" size={16} />
            {equation.result}
          </span>
        </p>

        <div className={styles.steps}>
          {steps.map((s) => (
            <div key={s.kicker} className={`${styles.step} rv`}>
              <IconBadge icon={s.icon} tone={s.tone} className={styles.badge} />
              <p className={styles.kicker}>{s.kicker}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
          <div className={`${styles.step} rv`}>
            <IconBadge icon="zap" tone="green" className={styles.badge} />
            <p className={styles.kicker}>{result.kicker}</p>
            <h3>{result.title}</h3>
            <ul className={styles.stats}>
              {result.stats.map((s) => (
                <li key={s.label}>
                  <Counter value={s.value} />
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.products}>
          <a className={`${styles.product} rv`} href={comics.href} rel="noopener">
            <div className={styles.art}>
              <Image src={comicsImage} alt={comics.imageAlt} sizes="(max-width: 860px) 100vw, 520px" />
            </div>
            <div className={styles.body}>
              <span className={styles.domain}>
                <Icon name="comic" />
                {bare(comics.href)}
              </span>
              <h3>{comics.title}</h3>
              <p>{comics.text}</p>
              <ul>
                {comics.facts.map((f) => (
                  <li key={f.label}>
                    <Icon name={f.icon} size={15} />
                    {f.label}
                  </li>
                ))}
              </ul>
              <span className={styles.go}>
                {comics.go} <Icon name="arrow" />
              </span>
            </div>
          </a>
          <a className={`${styles.product} rv`} href={game.href} rel="noopener">
            <div className={styles.art}>
              <Image src={gameImage} alt={game.imageAlt} sizes="(max-width: 860px) 100vw, 520px" />
            </div>
            <div className={styles.body}>
              <span className={styles.domain}>
                <Icon name="game" />
                {bare(game.href)}
              </span>
              <h3>{game.title}</h3>
              <p>{game.text}</p>
              <ul>
                {game.facts.map((f) => (
                  <li key={f.label}>
                    <Icon name={f.icon} size={15} />
                    {f.label}
                  </li>
                ))}
              </ul>
              <span className={styles.go}>
                {game.go} <Icon name="arrow" />
              </span>
            </div>
          </a>
        </div>

        <div className={styles.why}>
          {why.map((w) => (
            <div key={w.title} className="rv">
              <IconBadge icon={w.icon} tone={w.tone} className={styles.whyBadge} />
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
