// Turns the totals read from the database into the lines /status shows. Pure, no request here.
import { countedPages, homeFolds, type VisitKind } from "@/lib/visits";

export type PathTotal = {
  caminho: string;
  tipo: VisitKind;
  total: number;
  ultimos_30_dias: number;
  ultimos_7_dias: number;
  no_celular: number;
};
export type DayTotal = { dia: string; total: number; no_celular: number };
export type OriginTotal = { origem: string; total: number };
export type Stats = { paths: PathTotal[]; days: DayTotal[]; origins: OriginTotal[] };

export type Line = { label: string; value: string; detail: string; share: number };
export type StatusView = {
  cards: { value: string; label: string }[];
  days: Line[];
  pages: Line[];
  neverOpened: string[];
  folds: Line[];
  origins: Line[];
};

const number = new Intl.NumberFormat("pt-BR");
const percent = (part: number, whole: number) =>
  `${whole > 0 ? Math.min(100, Math.round((part / whole) * 100)) : 0}%`;
const sum = <T>(list: T[], pick: (item: T) => number) => list.reduce((total, item) => total + pick(item), 0);
const highest = (list: { total: number }[]) => Math.max(0, ...list.map((i) => i.total));

/** Today in São Paulo, as yyyy-mm-dd. */
export const todayInBrazil = (now = new Date()) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(now);

function lines<T extends { total: number }>(
  list: T[],
  max: number,
  text: (item: T) => Pick<Line, "label" | "detail">,
): Line[] {
  return list.map((item) => ({
    ...text(item),
    value: number.format(item.total),
    share: max > 0 ? Math.min(1, item.total / max) : 0,
  }));
}

export function statusView({ paths, days, origins }: Stats, today: string): StatusView {
  const opened = paths.filter((p) => p.tipo === "pagina");
  const pages = opened
    .filter((p) => Object.hasOwn(countedPages, p.caminho))
    .sort((a, b) => b.total - a.total);
  const total = sum(opened, (p) => p.total);
  const onPhone = sum(opened, (p) => p.no_celular);
  const homeViews = opened.find((p) => p.caminho === "/")?.total ?? 0;
  const reached = new Map(paths.filter((p) => p.tipo === "secao").map((p) => [p.caminho, p.total]));
  const folds = Object.entries(homeFolds).map(([id, label]) => ({ label, total: reached.get(id) ?? 0 }));
  const byDay = days.filter((d) => d.total > 0).sort((a, b) => b.dia.localeCompare(a.dia));
  const byOrigin = [...origins].sort((a, b) => b.total - a.total).slice(0, 10);
  const fromAll = sum(origins, (o) => o.total);

  const cards = [
    { value: number.format(days.find((d) => d.dia === today)?.total ?? 0), label: "hoje" },
    { value: number.format(sum(opened, (p) => p.ultimos_7_dias)), label: "últimos 7 dias" },
    { value: number.format(sum(opened, (p) => p.ultimos_30_dias)), label: "últimos 30 dias" },
    { value: number.format(total), label: "desde o início" },
  ];
  // With no visit there is no share to tell
  if (total > 0) cards.push({ value: percent(onPhone, total), label: "no celular" });

  return {
    cards,
    days: lines(byDay, highest(byDay), (d) => ({
      label: `${d.dia.slice(8, 10)}/${d.dia.slice(5, 7)}`,
      detail: `celular ${percent(d.no_celular, d.total)}`,
    })),
    pages: lines(pages, highest(pages), (p) => ({
      label: countedPages[p.caminho] ?? p.caminho,
      detail: `30 dias: ${number.format(p.ultimos_30_dias)}`,
    })),
    neverOpened: Object.entries(countedPages)
      .filter(([path]) => !pages.some((p) => p.caminho === path))
      .map(([, label]) => label),
    folds: reached.size
      ? lines(folds, homeViews, (f) => ({
          label: f.label,
          detail: `${percent(f.total, homeViews)} das aberturas`,
        }))
      : [],
    origins: lines(byOrigin, highest(byOrigin), (o) => ({
      label: o.origem,
      detail: percent(o.total, fromAll),
    })),
  };
}
