// The only door to Supabase (D-026). Server only: the secret key must never reach the browser, so never import
// this file from a "use client" component (tests/unit/supabase.test.ts checks). Talks to the REST API with fetch.
//
// Environment: SUPABASE_URL, SUPABASE_SECRET_KEY and SUPABASE_SCHEMA. If any is missing or invalid the
// connection is inactive: check supabaseEnabled() first; every operation then refuses to run, and nothing ever
// falls back to the "public" schema.

if (typeof window !== "undefined") throw new Error("src/lib/supabase.ts só pode rodar no servidor.");

const TIMEOUT_MS = 8000;
const NAME = /^[a-z_][a-z0-9_]*$/;
const RESERVED =
  /^(public|auth|storage|realtime|extensions|graphql|graphql_public|vault|information_schema|pg_.*)$/;
const OPERATOR =
  /^(not\.)?(eq|neq|gt|gte|lt|lte|like|ilike|match|imatch|in|is|isdistinct|cs|cd|ov|sl|sr|nxr|nxl|adj|fts|plfts|phfts|wfts)(\(\w+\))?\./;
/** Query parameters that are not filters: they never protect an update or a delete. */
const NOT_FILTERS = new Set(["select", "order", "limit", "offset", "columns", "on_conflict"]);

/** PostgREST query: { id: "eq.5", order: "criado_em.desc", limit: "10" }. */
export type Query = Record<string, string>;
export type Row = Record<string, unknown>;
/** Ask for the affected rows back. Needs select permission on the table, besides the write one. */
type Options = { returning?: boolean };

type Config = { url: string; key: string; schema: string };

/** Never carries the key, the row or the database message, which may quote personal data. */
export class SupabaseError extends Error {
  constructor(
    message: string,
    readonly status: number | null = null,
    readonly code: string | null = null,
  ) {
    super(message);
    this.name = "SupabaseError";
  }
}

function readConfig(): Config | { problem: string } {
  const names = ["SUPABASE_URL", "SUPABASE_SECRET_KEY", "SUPABASE_SCHEMA"] as const;
  const missing = names.filter((n) => !process.env[n]?.trim());
  if (missing.length) return { problem: `falta configurar ${missing.join(", ")}` };
  const [url, key, schema] = names.map((n) => process.env[n]!.trim()) as [string, string, string];

  if (!NAME.test(schema) || RESERVED.test(schema))
    return { problem: "SUPABASE_SCHEMA inválido ou reservado" };
  if (!URL.canParse(url) || new URL(url).protocol !== "https:")
    return { problem: "SUPABASE_URL precisa ser um endereço https" };
  return { url: new URL(url).origin, key, schema };
}

/** Why the connection is inactive, or null when it is configured. Names variables, never values. */
export function supabaseProblem(): string | null {
  const c = readConfig();
  return "problem" in c ? c.problem : null;
}

export function supabaseEnabled(): boolean {
  return supabaseProblem() === null;
}

async function request(method: string, path: string, extra: { body?: unknown; returning?: boolean } = {}) {
  const c = readConfig();
  if ("problem" in c) throw new SupabaseError(`Supabase inativo: ${c.problem}.`);

  const reading = method === "GET";
  const headers: Record<string, string> = {
    apikey: c.key,
    Authorization: `Bearer ${c.key}`,
    [reading ? "Accept-Profile" : "Content-Profile"]: c.schema,
  };
  if (extra.body !== undefined) headers["Content-Type"] = "application/json";
  if (extra.returning !== undefined)
    headers.Prefer = extra.returning ? "return=representation" : "return=minimal";

  let status: number;
  let text: string;
  try {
    const response = await fetch(`${c.url}/rest/v1/${path}`, {
      method,
      headers,
      body: extra.body === undefined ? undefined : JSON.stringify(extra.body),
      cache: "no-store",
      redirect: "error", // a redirect would carry the key to another address
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    status = response.status;
    text = await response.text();
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    throw new SupabaseError(
      timedOut ? "Supabase não respondeu a tempo." : "Falha de rede ao chamar o Supabase.",
    );
  }

  const json = parse(text);
  if (status < 200 || status > 299) {
    const raw = (json as { code?: unknown } | null)?.code;
    const code = typeof raw === "string" && /^\w{1,20}$/.test(raw) ? raw : null;
    throw new SupabaseError(
      `Supabase recusou ${method}: ${status}${code ? ` (${code})` : ""}.`,
      status,
      code,
    );
  }
  return json;
}

function parse(text: string): unknown {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function path(name: string, query: Query = {}): string {
  if (!NAME.test(name)) throw new SupabaseError("Nome de tabela ou função inválido.");
  const search = new URLSearchParams(query).toString();
  return search ? `${name}?${search}` : name;
}

/** Update and delete without a real filter would hit the whole table: refuse before any request. */
function filtered(table: string, filter: Query): string {
  const entries = Object.entries(filter);
  const valid = entries.every(([column, value]) =>
    ["and", "or", "not.and", "not.or"].includes(column)
      ? /^\(.+\)$/.test(value)
      : !NOT_FILTERS.has(column) && OPERATOR.test(value),
  );
  if (!entries.length || !valid)
    throw new SupabaseError('Atualizar e apagar exigem filtro, como { id: "eq.5" }.');
  return path(table, filter);
}

export async function select<T = Row>(table: string, query: Query = {}): Promise<T[]> {
  return ((await request("GET", path(table, query))) ?? []) as T[];
}

export async function insert<T = Row>(table: string, rows: Row | Row[], options: Options = {}): Promise<T[]> {
  const returning = options.returning ?? false;
  return ((await request("POST", path(table), { body: rows, returning })) ?? []) as T[];
}

export async function update<T = Row>(
  table: string,
  filter: Query,
  changes: Row,
  options: Options = {},
): Promise<T[]> {
  const returning = options.returning ?? false;
  return ((await request("PATCH", filtered(table, filter), { body: changes, returning })) ?? []) as T[];
}

export async function remove<T = Row>(table: string, filter: Query, options: Options = {}): Promise<T[]> {
  const returning = options.returning ?? false;
  return ((await request("DELETE", filtered(table, filter), { returning })) ?? []) as T[];
}

/** Calls a database function of this project's schema. */
export async function rpc<T = unknown>(name: string, args: Row = {}): Promise<T> {
  return (await request("POST", `rpc/${path(name)}`, { body: args })) as T;
}

/** Read-only test of the real connection: 200 means ready, even with an empty schema. */
export async function checkConnection(): Promise<{ ok: boolean; message: string }> {
  try {
    await request("GET", "");
    return { ok: true, message: "Conexão operacional: o Supabase respondeu 200 para o schema configurado." };
  } catch (error) {
    if (!(error instanceof SupabaseError)) throw error;
    return { ok: false, message: explain(error) };
  }
}

function explain({ status, code, message }: SupabaseError): string {
  if (status === 401 || status === 403) return `Chave recusada (${status}): confira SUPABASE_SECRET_KEY.`;
  if (status === 406 && code === "PGRST106")
    return 'Schema ainda não liberado (406): acrescente-o em "Exposed schemas", na Data API.';
  if (status === null && !message.startsWith("Supabase inativo"))
    return `${message} Confira SUPABASE_URL e se o banco não está pausado.`;
  return message;
}
