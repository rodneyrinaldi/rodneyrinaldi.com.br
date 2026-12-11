import Image from "next/image";
import photo from "@/assets/profile/rodney-rinaldi.webp";
import { cvLabels as t, cvView, type CvEntry, type CvVariant } from "@/lib/content/curriculo";
import { isPending, landing, type Pending } from "@/lib/landings";
import { author, bare } from "@/lib/site";
import { LandingShell } from "./LandingShell";
import { PrintButton } from "./PrintButton";
import styles from "./CvPage.module.css";

/** A text, or the dashed hint of a field still to be filled. */
function Field({ value, as: Tag = "span" }: { value: string | Pending; as?: "span" | "p" }) {
  if (isPending(value)) return <Tag className={styles.pending}>{value.pending}</Tag>;
  return <Tag>{value}</Tag>;
}

function Entries({ items }: { items: CvEntry[] }) {
  return (
    <ol className={styles.entries}>
      {items.map((e) => (
        <li key={`${e.title}-${e.org}-${e.period}`} className={styles[e.track]}>
          <div className={styles.entryHead}>
            <strong>{e.title}</strong>
            <span className={styles.period}>{e.period}</span>
          </div>
          <span className={styles.org}>{e.org}</span>
          {e.points.length > 0 && (
            <ul>
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

function List({ items }: { items: (string | Pending)[] }) {
  return (
    <ul className={styles.list}>
      {items.map((v) => (
        <li key={isPending(v) ? v.pending : v}>
          <Field value={v} />
        </li>
      ))}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** One version of the résumé (D-024), on screen and on paper. */
export function CvPage({ slug, variant }: { slug: string; variant: CvVariant }) {
  const page = landing(slug);
  const cv = cvView(variant);
  return (
    <LandingShell className={styles.page} actions={<PrintButton label={t.printLabel} short={t.printShort} />}>
      <article className={`wrap ${styles.sheet}`}>
        <header className={styles.head}>
          <span className={styles.photoRing}>
            <Image src={photo} alt={t.photoAlt} className={styles.photo} sizes="128px" priority />
          </span>
          <div>
            <p className={styles.kicker}>{cv.kicker}</p>
            <h1 className={styles.name}>{t.name}</h1>
            <p className={styles.headline}>{cv.headline}</p>
            <p className={styles.facts}>
              {author.oab}
              <span aria-hidden="true"> · </span>
              {t.location}
            </p>
          </div>
        </header>

        <div className={styles.body}>
          <div className={styles.main}>
            <Section title={t.summary}>
              <Field value={cv.summary} as="p" />
            </Section>
            <Section title={t.experience}>
              <Entries items={cv.experience} />
            </Section>
            {cv.projects.length > 0 && (
              <Section title={t.projects}>
                <Entries items={cv.projects} />
              </Section>
            )}
            <Section title={t.education}>
              <Entries items={cv.education} />
            </Section>
          </div>

          <aside className={styles.side}>
            <Section title={t.skills}>
              {cv.skills.map((g) => (
                <div key={g.title} className={`${styles.group} ${styles[g.track]}`}>
                  <h3>{g.title}</h3>
                  <List items={g.items} />
                </div>
              ))}
            </Section>
            {cv.courses.length > 0 && (
              <Section title={t.courses}>
                <List items={cv.courses} />
              </Section>
            )}
            <Section title={t.languages}>
              <List items={cv.languages} />
            </Section>
            {cv.clients.length > 0 && (
              <Section title={t.clients}>
                <p className={styles.clients}>{cv.clients.join(", ")}.</p>
              </Section>
            )}
            <Section title={t.links}>
              <ul className={styles.list}>
                {cv.links.map((url) => (
                  <li key={url}>
                    <a href={url} rel="noopener">
                      {bare(url)}
                    </a>
                  </li>
                ))}
              </ul>
            </Section>
          </aside>
        </div>

        <footer className={styles.end}>
          <blockquote className={styles.epigraph}>
            <p>{t.epigraph}</p>
            <cite>{t.epigraphAuthor}</cite>
          </blockquote>
          <p className={styles.updated}>
            {t.updatedLabel} {page.updated}
          </p>
        </footer>
      </article>

      {!page.published && <p className={`wrap ${styles.draft}`}>{t.draftNote}</p>}
    </LandingShell>
  );
}
