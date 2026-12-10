import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { plain, tokenize } from "../../src/lib/code.ts";
import { activeFold } from "../../src/lib/ui/folds.ts";
import { curtainAt, smooth } from "../../src/lib/ui/motion.ts";

describe("activeFold", () => {
  const folds = [
    { key: "inicio", top: -900 },
    { key: "ideia", top: 100 },
    { key: "oficios", top: 1200 },
  ];
  it("picks the last fold above the reading line", () => {
    assert.equal(activeFold(folds, 360, false), "ideia");
  });
  it("keeps the first fold before any other reaches the line", () => {
    assert.equal(
      activeFold(
        [
          { key: "inicio", top: 0 },
          { key: "ideia", top: 900 },
        ],
        360,
        false,
      ),
      "inicio",
    );
  });
  it("gives the last fold at the bottom of the page", () => {
    assert.equal(activeFold(folds, 360, true), "oficios");
  });
  it("returns null without folds", () => {
    assert.equal(activeFold([], 360, false), null);
  });
});

describe("tokenize", () => {
  it("splits marked tokens and plain text", () => {
    assert.deepEqual(tokenize('«k|const» x = «s|"a"»'), [
      { kind: "k", text: "const" },
      { kind: null, text: " x = " },
      { kind: "s", text: '"a"' },
    ]);
  });
  it("strips the markup for plain text", () => {
    assert.equal(plain("«k|return» «n|false»"), "return false");
  });
});

describe("motion", () => {
  it("smooth stays between 0 and 1", () => {
    assert.equal(smooth(-1), 0);
    assert.equal(smooth(2), 1);
    assert.equal(smooth(0.5), 0.5);
  });
  it("the curtain starts closed and rests in the middle", () => {
    assert.equal(curtainAt(0), 100);
    assert.equal(curtainAt(5000), 50);
    assert.ok(curtainAt(1000) < 30);
  });
});
