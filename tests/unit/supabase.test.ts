// The Supabase door (src/lib/supabase.ts), with simulated answers: no test touches the real database.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";
import * as db from "../../src/lib/supabase.ts";

const KEY = "chave-de-teste";
const realFetch = globalThis.fetch;
const realEnv = { ...process.env };
let calls: { url: URL; init: RequestInit; headers: Record<string, string> }[] = [];

function answer(status: number, body: unknown = null) {
  globalThis.fetch = async (input, init = {}) => {
    calls.push({ url: new URL(String(input)), init, headers: init.headers as Record<string, string> });
    return new Response(body === null ? null : JSON.stringify(body), { status });
  };
}

beforeEach(() => {
  calls = [];
  process.env.SUPABASE_URL = "https://exemplo.supabase.co/";
  process.env.SUPABASE_SECRET_KEY = KEY;
  process.env.SUPABASE_SCHEMA = "rodneyrinaldi";
  answer(200, []);
});

afterEach(() => {
  globalThis.fetch = realFetch;
  process.env = { ...realEnv };
});

describe("configuration", () => {
  for (const name of ["SUPABASE_URL", "SUPABASE_SECRET_KEY", "SUPABASE_SCHEMA"]) {
    it(`stays inactive without ${name}, and makes no request`, async () => {
      delete process.env[name];
      assert.equal(db.supabaseEnabled(), false);
      assert.match(db.supabaseProblem() ?? "", new RegExp(name));
      await assert.rejects(db.select("notas"), /Supabase inativo/);
      assert.equal(calls.length, 0);
    });
  }

  it("refuses public, reserved and malformed schemas", () => {
    for (const schema of ["public", "auth", "storage", "pg_catalog", "graphql_public", "Com-Hifen", "1abc"]) {
      process.env.SUPABASE_SCHEMA = schema;
      assert.equal(db.supabaseEnabled(), false, schema);
    }
  });

  it("refuses an address that is not https", () => {
    process.env.SUPABASE_URL = "http://exemplo.supabase.co";
    assert.equal(db.supabaseEnabled(), false);
  });
});

describe("operations", () => {
  it("reads with the key, the schema and the query", async () => {
    answer(200, [{ id: 1 }]);
    assert.deepEqual(await db.select("notas", { id: "eq.1", limit: "5" }), [{ id: 1 }]);
    const { url, init, headers } = calls[0]!;
    assert.equal(url.href, "https://exemplo.supabase.co/rest/v1/notas?id=eq.1&limit=5");
    assert.equal(init.method, "GET");
    assert.equal(headers.apikey, KEY);
    assert.equal(headers.Authorization, `Bearer ${KEY}`);
    assert.equal(headers["Accept-Profile"], "rodneyrinaldi");
    assert.equal(headers["Content-Profile"], undefined);
    assert.ok(init.signal, "sem tempo limite");
    assert.equal(init.redirect, "error");
  });

  it("writes with Content-Profile, and returns rows only when asked", async () => {
    answer(201);
    assert.deepEqual(await db.insert("notas", { texto: "a" }), []);
    answer(200, [{ id: 2 }]);
    assert.deepEqual(await db.update("notas", { id: "eq.2" }, { texto: "b" }, { returning: true }), [
      { id: 2 },
    ]);
    answer(204);
    await db.remove("notas", { id: "eq.2" });
    answer(200, 7);
    assert.equal(await db.rpc("soma", { a: 3, b: 4 }), 7);

    assert.deepEqual(
      calls.map((c) => c.init.method),
      ["POST", "PATCH", "DELETE", "POST"],
    );
    for (const c of calls) assert.equal(c.headers["Content-Profile"], "rodneyrinaldi");
    assert.equal(calls[0]!.headers.Prefer, "return=minimal");
    assert.equal(calls[1]!.headers.Prefer, "return=representation");
    assert.equal(calls[2]!.url.search, "?id=eq.2");
    assert.equal(calls[3]!.url.pathname, "/rest/v1/rpc/soma");
  });

  it("refuses to update or delete without a real filter", async () => {
    for (const filter of [{}, { limit: "1" }, { select: "eq.id" }, { id: "5" }, { id: "" }, { or: "" }]) {
      const query = filter as db.Query;
      await assert.rejects(db.update("notas", query, { texto: "x" }), /exigem filtro/);
      await assert.rejects(db.remove("notas", query), /exigem filtro/);
    }
    assert.equal(calls.length, 0);
  });

  it("refuses names that would leave the table's path", async () => {
    for (const name of ["", "../outro", "notas?x=1", "a/b"])
      await assert.rejects(db.select(name), /inválido/);
    assert.equal(calls.length, 0);
  });
});

describe("errors", () => {
  it("carry the status and the code, never the key nor the database message", async () => {
    answer(409, { code: "23505", message: "duplicado", details: "Key (email)=(fulano@exemplo.com)" });
    await assert.rejects(db.insert("notas", { email: "fulano@exemplo.com" }), (e: db.SupabaseError) => {
      assert.equal(e.status, 409);
      assert.equal(e.code, "23505");
      assert.ok(!`${e.message}${e.stack}`.includes("fulano"));
      assert.ok(!`${e.message}${e.stack}`.includes(KEY));
      return true;
    });
  });

  it("tell a timeout from a network failure", async () => {
    globalThis.fetch = async () => {
      throw new DOMException("", "TimeoutError");
    };
    await assert.rejects(db.select("notas"), /a tempo/);
    globalThis.fetch = async () => {
      throw new TypeError("fetch failed");
    };
    await assert.rejects(db.select("notas"), /Falha de rede/);
  });
});

describe("connection check", () => {
  it("is a read of the API root, and 200 is enough", async () => {
    answer(200, {});
    assert.equal((await db.checkConnection()).ok, true);
    assert.equal(calls[0]!.url.href, "https://exemplo.supabase.co/rest/v1/");
    assert.equal(calls[0]!.init.method, "GET");
    assert.equal(calls[0]!.headers["Accept-Profile"], "rodneyrinaldi");
  });

  it("names the cause of each failure", async () => {
    const message = async () => {
      const result = await db.checkConnection();
      assert.equal(result.ok, false);
      return result.message;
    };
    for (const status of [401, 403]) {
      answer(status);
      assert.match(await message(), /Chave recusada/);
    }
    answer(406, { code: "PGRST106" });
    assert.match(await message(), /Exposed schemas/);
    answer(503);
    assert.match(await message(), /503/);
    globalThis.fetch = async () => {
      throw new TypeError("fetch failed");
    };
    assert.match(await message(), /pausado/);
    delete process.env.SUPABASE_SCHEMA;
    assert.match(await message(), /SUPABASE_SCHEMA/);
  });
});

describe("the key stays on the server", () => {
  const sources = readdirSync("src", { recursive: true, encoding: "utf8" })
    .filter((f) => /\.tsx?$/.test(f))
    .map((f) => ({ f, text: readFileSync(join("src", f), "utf8") }));

  it("no client component imports the module, and no variable is exposed", () => {
    for (const { f, text } of sources) {
      const client = /^\s*["']use client["']/.test(text);
      assert.ok(!(client && /lib\/supabase/.test(text)), `${f} leva o Supabase para o navegador`);
      assert.ok(!/NEXT_PUBLIC_SUPABASE/.test(text), `${f} expõe uma variável do Supabase`);
    }
  });

  it("only the module reads the Supabase variables", () => {
    for (const { f, text } of sources)
      if (!f.endsWith("supabase.ts")) assert.ok(!/process\.env\.SUPABASE/.test(text), f);
  });
});
