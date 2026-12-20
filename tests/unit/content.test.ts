// Voice and ethics rules applied to every visitor-facing text (docs/requisitos.md, "Voz" and "Ética").
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import * as home from "../../src/lib/content/home.ts";
import { notFound } from "../../src/lib/content/not-found.ts";
import { plain } from "../../src/lib/code.ts";
import { author, nav } from "../../src/lib/site.ts";

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|css)$/.test(p) ? [p] : [];
  });
}

const texts = strings([home, notFound]).map(plain);
const sources = files("src").map((p) => ({ p, text: readFileSync(p, "utf8") }));

describe("voice", () => {
  it("never uses the long dash", () => {
    for (const { p, text } of sources) assert.ok(!text.includes("\u2014"), `travessão em ${p}`);
  });

  it("never uses emojis", () => {
    const emoji = /\p{Extended_Pictographic}/u;
    for (const t of texts) assert.ok(!emoji.test(t), `emoji em: ${t}`);
  });
});

describe("OAB ethics", () => {
  it("never calls the author a specialist", () => {
    for (const t of texts) assert.ok(!/especialista/i.test(t), `"especialista" em: ${t}`);
  });

  it("never mentions prices or fees", () => {
    for (const t of texts) assert.ok(!/R\$|honor[aá]rio|pre[cç]o/i.test(t), `preço em: ${t}`);
  });

  it("keeps the name and the OAB number available to the page", () => {
    assert.equal(author.name, "Rodney Rinaldi");
    assert.equal(author.oab, "OAB/SP 417.198");
  });
});

describe("structure", () => {
  it("every menu item points to a fold of the home page", () => {
    const page = sources.map((s) => s.text).join("\n");
    for (const item of nav) {
      const id = item.href.replace("/#", "");
      assert.ok(page.includes(`id="${id}"`), `seção #${id} não encontrada`);
      assert.ok(page.includes(`data-nav="${item.key}"`), `dobra ${item.key} sem data-nav`);
    }
  });

  it("every law piece of the examples has its code pair and vice versa", () => {
    for (const ex of home.practice.examples) {
      const law = new Set(ex.law.map((l) => l.key).filter(Boolean));
      const code = new Set(ex.code.map((c) => c.key).filter(Boolean));
      assert.deepEqual([...law].sort(), [...code].sort(), ex.id);
    }
  });
});
