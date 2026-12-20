// Anonymous visit count (D-027): what may be stored and what /status tells.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";
import { landings } from "../../src/lib/landings.ts";
import { statusView, todayInBrazil, type PathTotal } from "../../src/lib/status.ts";
import { countedPages, homeFolds, originOf, visitFrom } from "../../src/lib/visits.ts";

const PHONE = "Mozilla/5.0 (Linux; Android 14) Chrome/140 Mobile Safari/537.36";
const DESKTOP = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140 Safari/537.36";

describe("visitFrom", () => {
  it("keeps only the page, the device and the domain of origin", () => {
    const body = { caminho: "/", tipo: "pagina", origem: "https://www.google.com/search?q=nome", extra: "x" };
    assert.deepEqual(visitFrom(body, PHONE), {
      caminho: "/",
      tipo: "pagina",
      aparelho: "celular",
      origem: "google.com",
    });
    assert.equal(visitFrom({ caminho: "case", tipo: "secao" }, DESKTOP)?.aparelho, "computador");
  });

  it("refuses bots, unknown addresses and malformed bodies", () => {
    const home = { caminho: "/", tipo: "pagina" };
    for (const agent of [null, "", "Googlebot/2.1", "curl/8", "HeadlessChrome/140"])
      assert.equal(visitFrom(home, agent), null, String(agent));
    for (const body of [null, "x", {}, { caminho: "/status", tipo: "pagina" }, { caminho: "/", tipo: "x" }])
      assert.equal(visitFrom(body, DESKTOP), null);
    for (const caminho of ["constructor", "__proto__", "/?cpf=1", "/curriculo"])
      assert.equal(visitFrom({ caminho, tipo: "pagina" }, DESKTOP), null, caminho);
  });

  it("never takes this site, a broken address or another protocol as origin", () => {
    for (const r of ["", "x", 1, "https://rodneyrinaldi.com.br/a", "http://localhost:3000", "file:///c:/a"])
      assert.equal(originOf(r), null);
  });
});

describe("what counts", () => {
  it("landing pages stay out, so /status never reveals them", () => {
    for (const l of landings) assert.ok(!(`/${l.slug}` in countedPages));
  });

  it("every counted fold exists on the home page", () => {
    const home = readdirSync("src/components/home")
      .filter((f) => f.endsWith(".tsx"))
      .map((f) => readFileSync(`src/components/home/${f}`, "utf8"))
      .join("\n");
    for (const id of Object.keys(homeFolds)) assert.ok(home.includes(`id="${id}"`), id);
  });
});

describe("statusView", () => {
  const path = (caminho: string, tipo: PathTotal["tipo"], total: number, last30 = total): PathTotal => ({
    caminho,
    tipo,
    total,
    ultimos_30_dias: last30,
    ultimos_7_dias: 3,
    no_celular: total / 2,
  });

  it("adds pages only, newest day first", () => {
    const v = statusView(
      {
        paths: [path("ideia", "secao", 500), path("/", "pagina", 1234, 84)],
        days: [
          { dia: "2026-12-19", total: 4, no_celular: 1 },
          { dia: "2026-12-20", total: 2, no_celular: 2 },
        ],
        origins: [{ origem: "google.com", total: 5 }],
      },
      "2026-12-20",
    );
    assert.deepEqual(
      v.cards.map((c) => `${c.value} ${c.label}`),
      ["2 hoje", "3 últimos 7 dias", "84 últimos 30 dias", "1.234 desde o início", "50% no celular"],
    );
    assert.deepEqual(
      v.days.map((d) => `${d.label} ${d.value} ${d.detail}`),
      ["20/12 2 celular 100%", "19/12 4 celular 25%"],
    );
    assert.equal(v.pages[0]!.label, "Início");
    assert.equal(v.pages[0]!.detail, "30 dias: 84");
    assert.deepEqual(v.neverOpened, ["Privacidade"]);
    assert.equal(v.folds[0]!.detail, "41% das aberturas");
    assert.equal(v.origins[0]!.detail, "100%");
  });

  it("with no visit, shows zeros and leaves out what cannot be told", () => {
    const v = statusView({ paths: [], days: [], origins: [] }, "2026-12-20");
    assert.deepEqual(
      v.cards.map((c) => c.value),
      ["0", "0", "0", "0"],
    );
    assert.deepEqual([v.days, v.pages, v.folds, v.origins], [[], [], [], []]);
    assert.equal(v.neverOpened.length, 2);
  });

  it("turns the day at midnight in São Paulo", () => {
    assert.equal(todayInBrazil(new Date("2026-12-20T02:59:00Z")), "2026-12-19");
    assert.equal(todayInBrazil(new Date("2026-12-20T03:00:00Z")), "2026-12-20");
  });
});
