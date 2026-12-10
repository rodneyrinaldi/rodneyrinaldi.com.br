import { tokenize } from "@/lib/code";

/** One line of coloured code, from the «kind|text» markup. */
export function CodeTokens({ line }: { line: string }) {
  return (
    <>
      {tokenize(line).map((t, i) =>
        t.kind ? (
          <span key={i} className={`tok-${t.kind}`}>
            {t.text}
          </span>
        ) : (
          t.text
        ),
      )}
    </>
  );
}

/** The three window dots of an editor bar. */
export function WindowDots({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
