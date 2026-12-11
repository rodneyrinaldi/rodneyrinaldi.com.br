import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { author } from "@/lib/site";
import styles from "./LandingShell.module.css";

type Props = {
  children: ReactNode;
  /** Buttons on the right of the bar, such as printing. */
  actions?: ReactNode;
  /** Class of the page surface: the bar takes the same background, so it reads as part of the page. */
  className?: string;
};

/**
 * Frame of every landing page: a bar with only the logo and the page's actions, and a short footer.
 * No menu: a landing page stands alone (docs/novidades.md). Name and OAB stay visible in the footer.
 */
export function LandingShell({ children, actions, className = "" }: Props) {
  const year = new Date().getFullYear();
  return (
    <>
      <div className={`${styles.surface} ${className}`}>
        <header className={styles.bar}>
          <div className={`wrap ${styles.inner}`}>
            <Logo />
            {actions && <div className={styles.actions}>{actions}</div>}
          </div>
        </header>
        <main id="conteudo">{children}</main>
      </div>
      <footer className={styles.footer}>
        <div className={`wrap ${styles.footInner}`}>
          <span>
            © {year} {author.name} · {author.oab}
          </span>
          <Link href="/privacidade">Política de privacidade</Link>
        </div>
      </footer>
    </>
  );
}
