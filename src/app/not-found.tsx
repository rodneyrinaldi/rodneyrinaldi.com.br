import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CodeTokens, WindowDots } from "@/components/ui/Code";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { notFound as t } from "@/lib/content/not-found";
import styles from "./not-found.module.css";

// Security (D-028): the page is static and the same for every wrong address. It never shows, stores or sends
// the address that was typed, which may carry a token or a text planted by someone else.
export const metadata: Metadata = {
  title: t.title,
  description: t.lead,
  alternates: { canonical: null },
  robots: { index: false },
  referrer: "no-referrer",
};

// The 404 sits outside the route groups, so it brings the site's header and footer itself.
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <div className={`wrap ${styles.page}`}>
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h1 className="h2">
              {t.heading[0]} <span className="law">{t.heading[1]}</span>
            </h1>
            <p className="lead">{t.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.home} href="/">
                <Icon name="home" size={18} />
                {t.home}
              </Link>
              {t.links.map((l) => (
                <Link key={l.href} className={styles.link} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.editor} aria-hidden="true">
            <div className={styles.bar}>
              <WindowDots className={styles.dots} />
              <span>{t.file}</span>
            </div>
            <pre className={styles.code}>
              {t.code.map((line, i) => (
                <span key={i}>{line ? <CodeTokens line={line} /> : " "}</span>
              ))}
            </pre>
          </div>

          <aside className={styles.safety}>
            <Icon name="shield" size={22} />
            <div>
              <h2>{t.safetyTitle}</h2>
              <p>{t.safety}</p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
