import Link from "next/link";
import styles from "./Logo.module.css";

type Props = { size?: "header" | "footer" };

const split = ["M0 17C10 17 10 8 20 8", "M0 17C10 17 10 26 20 26"];
const join = ["M0 8C10 8 10 17 20 17", "M0 26C10 26 10 17 20 17"];

function Wire({ paths, joining }: { paths: string[]; joining?: boolean }) {
  return (
    <svg
      className={`${styles.wire}${joining ? ` ${styles.join}` : ""}`}
      viewBox="0 0 20 34"
      aria-hidden="true"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
      <path className={`${styles.pulse} ${styles.pAdv}`} pathLength={64} d={paths[0]} />
      <path className={`${styles.pulse} ${styles.pDev}`} pathLength={64} d={paths[1]} />
    </svg>
  );
}

/** The logo as a flow: rodneyrinaldi. splits into adv and dev and joins again in .br */
export function Logo({ size = "header" }: Props) {
  return (
    <Link
      className={`${styles.logo} ${styles[size]}`}
      href="/#topo"
      aria-label="rodneyrinaldi.adv.br e rodneyrinaldi.dev.br, início"
    >
      <span className={styles.name}>
        rodneyrinaldi<b>.</b>
      </span>
      <Wire paths={split} />
      <span className={styles.tld} aria-hidden="true">
        <span className={styles.adv}>adv</span>
        <span className={styles.dev}>dev</span>
      </span>
      <Wire paths={join} joining />
      <span className={styles.br}>.br</span>
    </Link>
  );
}
