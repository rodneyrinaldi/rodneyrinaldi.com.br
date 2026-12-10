import { Icon, type IconName } from "./Icon";
import styles from "./ArrowButton.module.css";

type Props = { tone?: "blue" | "green" | "yellow" | "outline"; icon?: IconName };

/** Round arrow at the end of a clickable card. The card turns it on hover through [data-arrow]. */
export function ArrowButton({ tone = "blue", icon = "arrow" }: Props) {
  return (
    <span className={`${styles.button} ${styles[tone]}`} data-arrow="">
      <Icon name={icon} />
    </span>
  );
}
