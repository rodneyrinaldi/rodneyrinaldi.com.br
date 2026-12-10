import type { ReactNode } from "react";
import styles from "./Eyebrow.module.css";

type Props = {
  children: ReactNode;
  /** law: formal blue; dev: lowercase code; social: yellow; dark: on night surfaces; light: on tinted cards */
  variant?: "law" | "dev" | "social" | "dark" | "light";
  reveal?: boolean;
};

/** Small label above a title. */
export function Eyebrow({ children, variant = "law", reveal = false }: Props) {
  return (
    <p data-eyebrow={variant} className={`${styles.eyebrow} ${styles[variant]}${reveal ? " rv" : ""}`}>
      {children}
    </p>
  );
}
