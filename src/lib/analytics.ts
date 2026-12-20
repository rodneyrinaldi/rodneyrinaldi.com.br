// Anonymous visit count (D-027), server only: writes one row per page opened or home fold reached, and reads
// the totals for /status. No IP, cookie or identifier is stored.
import type { DayTotal, OriginTotal, PathTotal, Stats } from "@/lib/status";
import { insert, select, supabaseEnabled } from "@/lib/supabase";
import type { Visit } from "@/lib/visits";

/** Only the published site counts: not development, local builds, tests or Vercel previews. */
export function countingEnabled(): boolean {
  return process.env.VERCEL_ENV === "production" && supabaseEnabled();
}

export async function recordVisit(visit: Visit): Promise<void> {
  await insert("acessos", visit);
}

export async function readStats(): Promise<Stats> {
  const [paths, days, origins] = await Promise.all([
    select<PathTotal>("resumo"),
    select<DayTotal>("por_dia"),
    select<OriginTotal>("origens"),
  ]);
  return { paths, days, origins };
}
