// Which menu item is active: the last fold whose top has passed the reading line.
// At the end of the page the last fold wins, even when it is short.

export type FoldBox = { key: string; top: number };

export function activeFold(folds: FoldBox[], readingLine: number, atBottom: boolean): string | null {
  if (folds.length === 0) return null;
  if (atBottom) return folds[folds.length - 1]!.key;
  let key = folds[0]!.key;
  for (const f of folds) {
    if (f.top <= readingLine) key = f.key;
    else break;
  }
  return key;
}
