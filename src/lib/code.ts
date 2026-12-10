// A tiny markup for coloured code in the content files: «k|text» marks a token of kind k.
// Kinds: k keyword, s string, f function or type, n number or boolean, c comment.

export type TokenKind = "k" | "s" | "f" | "n" | "c";
export type Token = { kind: TokenKind | null; text: string };

const MARK = /«([ksfnc])\|([^»]*)»/g;

export function tokenize(line: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of line.matchAll(MARK)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ kind: null, text: line.slice(last, at) });
    out.push({ kind: m[1] as TokenKind, text: m[2] ?? "" });
    last = at + m[0].length;
  }
  if (last < line.length) out.push({ kind: null, text: line.slice(last) });
  return out;
}

/** The line as plain text, without the markup. */
export const plain = (line: string) =>
  tokenize(line)
    .map((t) => t.text)
    .join("");
