// Small motion helpers shared by the client components.

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Smoothstep: 0 to 1 with soft start and end. */
export const smooth = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** Opening sweep of the hero curtain: [time in ms, position in %]. */
export const CURTAIN_KEYS: ReadonlyArray<readonly [number, number]> = [
  [0, 100],
  [1000, 24],
  [1650, 60],
  [2100, 50],
];

/** Curtain position at a time of the opening sweep. */
export function curtainAt(t: number, keys = CURTAIN_KEYS): number {
  const last = keys[keys.length - 1]!;
  if (t >= last[0]) return last[1];
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1]![0]) i++;
  const [ta, va] = keys[i]!;
  const [tb, vb] = keys[i + 1]!;
  return va + (vb - va) * easeOutCubic(clamp((t - ta) / (tb - ta), 0, 1));
}
