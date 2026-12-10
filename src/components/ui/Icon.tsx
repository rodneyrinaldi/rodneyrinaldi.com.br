import type { CSSProperties } from "react";
import { iconPaths, type IconName } from "./icon-paths";
import styles from "./Icon.module.css";

type Props = {
  name: IconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
};

/** Decorative line icon. Always hidden from assistive technology: the text next to it carries the meaning. */
export function Icon({ name, size, className, style }: Props) {
  const sizing = size ? { width: size, height: size, ...style } : style;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className ? `${styles.icon} ${className}` : styles.icon}
      style={sizing}
    >
      {iconPaths[name]}
    </svg>
  );
}

export type { IconName };
