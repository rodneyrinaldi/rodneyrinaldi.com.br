import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconBadge } from "@/components/ui/IconBadge";
import { forLaw } from "@/lib/content/home";
import styles from "./ForLaw.module.css";

/** For legal professionals: who it is for and the advantages of having both crafts in one person. */
export function ForLaw() {
  return (
    <section id="direito" data-nav="oficios" className="section tint-sm">
      <div className="wrap">
        <Eyebrow reveal>{forLaw.eyebrow}</Eyebrow>
        <h2 className="h2 rv">
          {forLaw.title[0]} <span className="law">{forLaw.title[1]}</span>
        </h2>
        <p className="lead rv">{forLaw.lead}</p>
        <ul className={`${styles.audiences} rv`}>
          {forLaw.audiences.map((a) => (
            <li key={a.label}>
              <IconBadge icon={a.icon} tone={a.tone} size="sm" />
              {a.label}
            </li>
          ))}
        </ul>
        <div className={styles.grid}>
          {forLaw.advantages.map((a) => (
            <div key={a.title} className={`${styles.item} rv`}>
              <IconBadge icon={a.icon} tone={a.tone} className={styles.badge} />
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
