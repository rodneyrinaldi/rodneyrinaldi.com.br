import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { readStats } from "@/lib/analytics";
import { statusView, todayInBrazil, type Line, type StatusView } from "@/lib/status";
import { supabaseEnabled } from "@/lib/supabase";
import styles from "./page.module.css";

// Open to whoever has the address, but not linked, not in the sitemap and not indexed (D-027).
// The author's panel reads this HTML: the status_* classes are a contract, always literal and alone.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Estatísticas de uso",
  description: "Páginas abertas neste site, sem identificar ninguém.",
  alternates: { canonical: "/status" },
  robots: { index: false, follow: false },
};

async function load(): Promise<StatusView | string> {
  if (!supabaseEnabled()) return "A contagem de acessos está desligada no momento.";
  try {
    return statusView(await readStats(), todayInBrazil());
  } catch (error) {
    console.error(`[status] ${(error as Error).message}`);
    return "Não foi possível ler os números agora. Tente de novo mais tarde.";
  }
}

function Rows({ lines }: { lines: Line[] }) {
  return (
    <ul className="status_rows">
      {lines.map((l) => (
        <li key={l.label}>
          <span className="status_label">{l.label}</span>
          <span className="status_bar" style={{ "--share": l.share } as CSSProperties} aria-hidden="true" />
          <span className="status_value">{l.value}</span>
          <span className="status_detail">{l.detail}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function StatusPage() {
  const view = await load();
  if (typeof view === "string")
    return (
      <div className={`wrap ${styles.page}`}>
        <h1>Estatísticas de uso</h1>
        <p className="status_note">{view}</p>
      </div>
    );

  return (
    <div className={`wrap ${styles.page}`}>
      <h1>Estatísticas de uso</h1>
      <p className="status_note">Páginas abertas, sem identificar ninguém.</p>
      <div className="status_cards">
        {view.cards.map((c) => (
          <div key={c.label}>
            <b>{c.value}</b>
            <span>{c.label}</span>
          </div>
        ))}
      </div>

      <h2>Por dia (últimos 30 dias)</h2>
      {view.days.length > 0 ? (
        <Rows lines={view.days} />
      ) : (
        <p className="status_note">Nenhum acesso neste período.</p>
      )}

      {view.pages.length > 0 && (
        <>
          <h2>Mais acessados</h2>
          <Rows lines={view.pages} />
        </>
      )}
      {view.neverOpened.length > 0 && (
        <>
          <p className="status_note">{`Sem nenhum acesso ainda (${view.neverOpened.length}):`}</p>
          <ul className="status_plain">
            {view.neverOpened.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </>
      )}

      {view.origins.length > 0 && (
        <>
          <h2>De onde chegam (últimos 90 dias)</h2>
          <Rows lines={view.origins} />
        </>
      )}
      {view.folds.length > 0 && (
        <>
          <h2>Até onde a home é lida</h2>
          <Rows lines={view.folds} />
        </>
      )}
    </div>
  );
}
