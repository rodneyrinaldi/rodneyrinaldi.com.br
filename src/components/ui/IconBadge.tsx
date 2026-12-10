import type { Tone } from "@/lib/content/home";
import { Icon, type IconName } from "./Icon";
import styles from "./IconBadge.module.css";

type Props = { icon: IconName; tone: Tone; size?: "sm" | "md" | "lg"; className?: string };

/** Icon inside a tinted circle, in one of the four colours. */
export function IconBadge({ icon, tone, size = "md", className }: Props) {
  return (
    <span className={`${styles.badge} ${styles[tone]} ${styles[size]}${className ? ` ${className}` : ""}`}>
      <Icon name={icon} className={styles.icon} />
    </span>
  );
}
