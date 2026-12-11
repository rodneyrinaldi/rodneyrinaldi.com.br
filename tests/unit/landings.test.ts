// Landing pages (docs/novidades.md): loose addresses, never linked from the home page, never published unfinished.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { cvLabels, cvView } from "../../src/lib/content/curriculo.ts";
import { landing, landings, pendingFields } from "../../src/lib/landings.ts";
import { nav } from "../../src/lib/site.ts";
import { plain } from "../../src/lib/code.ts";

const content: Record<string, unknown> = {
  curriculo: [cvLabels, cvView("geral")],
  "curriculo-advogado": [cvLabels, cvView("direito")],
  "curriculo-tecnologia": [cvLabels, cvView("tecnologia")],
};

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(p) ? [p] : [];
  });
}

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

describe("landing pages", () => {
  it("every registered page has its route and its content", () => {
    for (const l of landings) {
      assert.ok(existsSync(join("src/app/(novidades)", l.slug, "page.tsx")), `rota de /${l.slug} não existe`);
      assert.ok(content[l.slug], `conteúdo de /${l.slug} não registrado no teste`);
    }
  });

  it("the home page and its menu never link to a landing page", () => {
    const home = [
      ...files("src/components/home"),
      ...files("src/components/layout"),
      "src/lib/content/home.ts",
    ]
      .map((p) => readFileSync(p, "utf8"))
      .join("\n");
    for (const l of landings) {
      assert.ok(!nav.some((n) => n.href.includes(l.slug)), `menu aponta para /${l.slug}`);
      assert.ok(!new RegExp(`["'\`]/${l.slug}["'\`#?]`).test(home), `a home aponta para /${l.slug}`);
    }
  });

  it("a published page has no field left to fill", () => {
    for (const l of landings.filter((x) => x.published)) {
      assert.deepEqual(pendingFields(content[l.slug]), [], `/${l.slug} publicada com campos a preencher`);
    }
  });

  it("texts follow the voice and ethics rules", () => {
    for (const t of strings(content).map(plain)) {
      assert.ok(!t.includes("\u2014"), `travessão em: ${t}`);
      assert.ok(!/\p{Extended_Pictographic}/u.test(t), `emoji em: ${t}`);
      assert.ok(!/especialista/i.test(t), `"especialista" em: ${t}`);
      assert.ok(!/R\$|honor[aá]rio|pre[cç]o/i.test(t), `preço em: ${t}`);
    }
  });

  it("the README lists every landing page with its address, subject and dates", () => {
    const readme = readFileSync("README.md", "utf8");
    for (const l of landings) {
      const row = readme.split("\n").find((line) => line.includes(`rodneyrinaldi.com.br/${l.slug} `));
      assert.ok(row, `README sem a linha de /${l.slug} na seção "Landing pages"`);
      const cells = row.split("|").map((c) => c.trim());
      assert.ok(cells.includes(l.about), `README: assunto de /${l.slug} diferente do registro`);
      assert.ok(cells.includes(l.created), `README: data de criação de /${l.slug} diferente do registro`);
      assert.ok(cells.includes(l.updated), `README: data de alteração de /${l.slug} diferente do registro`);
      assert.ok(cells.includes(l.published ? "publicada" : "rascunho"), `README: situação de /${l.slug}`);
    }
  });

  it("each résumé version keeps only what serves it, and the general one keeps everything", () => {
    const all = cvView("geral");
    const lawCv = cvView("direito");
    const techCv = cvView("tecnologia");
    const titles = (v: typeof all) => [...v.experience, ...v.education].map((e) => e.title);
    // project management serves both
    assert.ok(titles(lawCv).includes("Pós-graduação em Gestão de Projetos e Portfólios"));
    assert.ok(titles(techCv).includes("Pós-graduação em Gestão de Projetos e Portfólios"));
    // digital law serves the law version only; engineering, the technology version only
    assert.ok(titles(lawCv).some((t) => t.includes("Direito da Comunicação Digital")));
    assert.ok(!titles(techCv).some((t) => t.includes("Direito")));
    assert.ok(!titles(lawCv).some((t) => t.includes("Engenharia")));
    assert.ok(techCv.courses.some((c) => typeof c === "string" && c.includes("Oracle")));
    assert.ok(!lawCv.courses.some((c) => typeof c === "string" && c.includes("Oracle")));
    assert.deepEqual(lawCv.clients, []);
    // the general version is the union
    for (const t of [...titles(lawCv), ...titles(techCv)]) assert.ok(titles(all).includes(t), t);
  });

  it("no version shows a personal address, phone or e-mail", () => {
    for (const t of strings(content)) {
      assert.ok(!/@|\d{4,5}[-.\s]\d{4}|\bRua\b|\bCEP\b/.test(t), `dado pessoal em: ${t}`);
    }
  });

  it("an unknown slug fails loudly", () => {
    assert.throws(() => landing("nao-existe"));
  });
});
