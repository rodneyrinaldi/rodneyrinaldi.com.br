"use client";

import { Icon } from "@/components/ui/Icon";
import styles from "./PrintButton.module.css";

/**
 * Opens the browser's print dialog, where the visitor can also save a PDF. Hidden without JavaScript.
 * On narrow screens only the short label shows; the full label stays as the accessible name.
 */
export function PrintButton({ label, short }: { label: string; short: string }) {
  return (
    <button type="button" className={styles.print} onClick={() => window.print()} aria-label={label}>
      <Icon name="printer" size={18} />
      <span className={styles.long} aria-hidden="true">
        {label}
      </span>
      <span className={styles.short} aria-hidden="true">
        {short}
      </span>
    </button>
  );
}
