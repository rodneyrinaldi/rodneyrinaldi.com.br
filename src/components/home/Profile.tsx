import Image from "next/image";
import photo from "@/assets/profile/rodney-rinaldi.webp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { profile, type Track } from "@/lib/content/home";
import { author } from "@/lib/site";
import styles from "./Profile.module.css";

const trackLabel: Record<Track, string> = { direito: "direito", tecnologia: "tecnologia" };

/** Who I am: photo and presentation, the path in law and technology, and education. */
export function Profile() {
  return (
    <section id="quem-sou" data-nav="perfil" className="section">
      <div className="wrap">
        <Eyebrow reveal>{profile.eyebrow}</Eyebrow>

        <div className={styles.top}>
          <div className={`${styles.card} rv`}>
            <div className={styles.head}>
              <Image
                src={photo}
                alt={profile.photoAlt}
                className={styles.photo}
                sizes="(max-width: 760px) 112px, 144px"
              />
              <div>
                <h2 className={styles.name}>{profile.name}</h2>
                <p className={styles.roles}>
                  <span className={styles.lawRole}>
                    {profile.roles.law} · {author.oab}
                  </span>
                  <span className={styles.devRole}>{profile.roles.dev}</span>
                </p>
              </div>
            </div>
            {profile.law.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
            <p className={styles.devText}>{profile.dev}</p>
          </div>

          <div className={styles.since}>
            {profile.since.map((s) => (
              <p key={s.year} className={`${styles.sinceItem} ${styles[s.track]} rv`}>
                <span>desde</span>
                <b>{s.year}</b>
                <span>{s.label}</span>
              </p>
            ))}
          </div>
        </div>

        <div className={styles.columns}>
          <div className={`${styles.block} rv`}>
            <h3>{profile.experienceTitle}</h3>
            <ol className={styles.timeline}>
              {profile.experience.map((e) => (
                <li key={`${e.org}-${e.period}`} className={styles[e.track]}>
                  <p className={styles.meta}>
                    <span className={styles.period}>{e.period}</span>
                    <span className={styles.tag}>{trackLabel[e.track]}</span>
                  </p>
                  <strong>{e.role}</strong>
                  <span className={styles.org}>{e.org}</span>
                  {e.points.length > 0 && (
                    <ul className={styles.points}>
                      {e.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className={`${styles.block} rv`}>
            <h3>{profile.educationTitle}</h3>
            <ol className={styles.timeline}>
              {profile.education.map((e) => (
                <li key={e.course} className={styles[e.track]}>
                  <p className={styles.meta}>
                    <span className={styles.period}>{e.years}</span>
                    <span className={styles.tag}>{trackLabel[e.track]}</span>
                  </p>
                  <strong>{e.course}</strong>
                  <span className={styles.org}>{e.school}</span>
                  {"thesis" in e && e.thesis && (
                    <p className={styles.thesis}>
                      <em>{profile.thesisLabel}:</em> {e.thesis}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
