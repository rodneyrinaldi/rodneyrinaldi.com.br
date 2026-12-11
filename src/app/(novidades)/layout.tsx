import type { ReactNode } from "react";

/**
 * Standalone landing pages: each one at its own address, none linked from the home page. Each page wraps
 * itself in LandingShell, so it can put its own actions in the bar and its own surface behind it.
 */
export default function NovidadesLayout({ children }: { children: ReactNode }) {
  return children;
}
