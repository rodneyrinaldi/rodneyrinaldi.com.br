// What the anonymous visit count accepts (D-027). Pure rules, shared by the browser and the server.
import { SITE_URL } from "@/lib/site";

export type VisitKind = "pagina" | "secao";
export type Visit = {
  caminho: string;
  tipo: VisitKind;
  aparelho: "celular" | "computador";
  origem: string | null;
};

/** Public pages that count. Landing pages stay out: /status is open and would reveal their addresses. */
export const countedPages: Record<string, string> = { "/": "Início", "/privacidade": "Privacidade" };

/** Folds of the home page after the opening, in order: the id of each section and its name in /status. */
export const homeFolds: Record<string, string> = {
  ideia: "A ideia",
  regras: "Uma regra, duas linguagens",
  dicionario: "Dicionário",
  oficios: "Dois ofícios",
  direito: "Para o direito",
  projetos: "Projetos",
  case: "O case",
  "quem-sou": "Quem sou",
  contato: "Contato",
};

const BOTS =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|slack|discord|linkedin|curl|wget|python|node|headless|lighthouse|monitor/i;
const PHONE = /mobi|android|iphone|ipad/i;

/** Only the domain of the previous site, never the full address; null when it is this site or unknown. */
export function originOf(referrer: unknown): string | null {
  if (typeof referrer !== "string" || !URL.canParse(referrer)) return null;
  const { protocol, hostname } = new URL(referrer);
  if (!/^https?:$/.test(protocol)) return null;
  const host = hostname.replace(/^www\./, "");
  return host === new URL(SITE_URL).hostname || host === "localhost" ? null : host.slice(0, 100);
}

/** The row to store, or null when it must not count: bot, unknown address or malformed body. */
export function visitFrom(body: unknown, userAgent: string | null): Visit | null {
  if (!userAgent || BOTS.test(userAgent) || typeof body !== "object" || body === null) return null;
  const { caminho, tipo, origem } = body as Record<string, unknown>;
  if (typeof caminho !== "string" || (tipo !== "pagina" && tipo !== "secao")) return null;
  if (!Object.hasOwn(tipo === "pagina" ? countedPages : homeFolds, caminho)) return null;
  return {
    caminho,
    tipo,
    aparelho: PHONE.test(userAgent) ? "celular" : "computador",
    origem: tipo === "pagina" ? originOf(origem) : null,
  };
}
