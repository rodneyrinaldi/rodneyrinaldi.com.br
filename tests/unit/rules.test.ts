import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { anonymize } from "../../src/lib/rules/anonymize.ts";
import { ageOn, parseDateInput, voteStatus } from "../../src/lib/rules/vote.ts";

describe("anonymize (CF, art. 5º, LXXIX)", () => {
  it("masks CPF, e-mail and phone", () => {
    const r = anonymize("Sou o João, CPF 123.456.789-09, joao@exemplo.com, (11) 98765-4321");
    assert.equal(r.text, "Sou o João, CPF [cpf], [e-mail], [telefone]");
    assert.equal(r.found, 3);
  });

  it("accepts CPF without punctuation and phones without parentheses", () => {
    assert.equal(anonymize("12345678909").text, "[cpf]");
    assert.equal(anonymize("ligue 11 3456-7890").text, "ligue [telefone]");
  });

  it("leaves text without personal data untouched", () => {
    assert.deepEqual(anonymize("Todos são iguais perante a lei."), {
      text: "Todos são iguais perante a lei.",
      found: 0,
    });
  });
});

describe("voteStatus (CF, art. 14, § 1º)", () => {
  it("follows each item of the article", () => {
    assert.equal(voteStatus(15, true), "não vota");
    assert.equal(voteStatus(16, true), "facultativo");
    assert.equal(voteStatus(17, false), "facultativo");
    assert.equal(voteStatus(18, true), "obrigatório");
    assert.equal(voteStatus(40, false), "facultativo");
    assert.equal(voteStatus(69, true), "obrigatório");
    assert.equal(voteStatus(70, true), "facultativo");
  });
});

describe("ageOn", () => {
  const birth = new Date(2008, 11, 20);
  it("counts the birthday only when it arrives", () => {
    assert.equal(ageOn(birth, new Date(2026, 11, 19)), 17);
    assert.equal(ageOn(birth, new Date(2026, 11, 20)), 18);
  });
  it("handles 29 February", () => {
    assert.equal(ageOn(new Date(2008, 1, 29), new Date(2026, 1, 28)), 17);
    assert.equal(ageOn(new Date(2008, 1, 29), new Date(2026, 2, 1)), 18);
  });
});

describe("parseDateInput", () => {
  it("reads yyyy-mm-dd as a local date", () => {
    const d = parseDateInput("2009-03-15");
    assert.ok(d);
    assert.deepEqual([d.getFullYear(), d.getMonth(), d.getDate()], [2009, 2, 15]);
  });
  it("rejects anything else", () => {
    assert.equal(parseDateInput(""), null);
    assert.equal(parseDateInput("15/03/2009"), null);
  });
});
