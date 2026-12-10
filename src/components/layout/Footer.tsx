import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { footer } from "@/lib/content/home";
import { author, bare, footerAddresses, nav } from "@/lib/site";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo size="footer" />
            <p>{footer.about}</p>
          </div>
          <div className={styles.col}>
            <h2>Navegar</h2>
            <ul>
              {nav
                .filter((n) => n.key !== "inicio")
                .map((n) => (
                  <li key={n.key}>
                    <a href={n.href}>
                      <Icon name={n.icon} className={styles.icon} />
                      {n.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
          <div className={styles.col}>
            <h2>Endereços</h2>
            <ul>
              {footerAddresses.map((url) => (
                <li key={url}>
                  <a href={url} rel="noopener">
                    {bare(url)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <h2>Informações</h2>
            <ul>
              <li>{author.name}</li>
              <li>{author.oab}</li>
              <li>{footer.privacyNote}</li>
              <li>
                <Link href="/privacidade">Política de privacidade</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.ghost} aria-hidden="true">
          {footer.ghost[0]} <em>{footer.ghost[1]}</em> {footer.ghost[2]}
        </div>
        <div className={styles.bottom}>
          <span>
            © {year} {author.name}. {footer.disclaimer}
          </span>
          <span>
            {author.name} · {author.oab}
          </span>
        </div>
      </div>
    </footer>
  );
}
