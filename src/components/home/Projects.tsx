import { ArrowButton } from "@/components/ui/ArrowButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconBadge } from "@/components/ui/IconBadge";
import { projects } from "@/lib/content/home";
import styles from "./Projects.module.css";

/** Things I made: each row opens the project's own site. */
export function Projects() {
  return (
    <section id="projetos" data-nav="projetos" className="section">
      <div className="wrap">
        <Eyebrow reveal>{projects.eyebrow}</Eyebrow>
        <h2 className="h2 rv">{projects.title}</h2>
        <p className="lead rv">{projects.lead}</p>
        <ul className={styles.list}>
          {projects.items.map((p) => (
            <li key={p.name} className="rv">
              <a className={styles.row} href={p.href} rel="noopener">
                <IconBadge icon={p.icon} tone={p.tone} size="lg" />
                <div>
                  <h3>{p.name}</h3>
                  <p className={styles.tags}>
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                </div>
                <p className={styles.text}>{p.text}</p>
                <ArrowButton tone="outline" icon="out" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
