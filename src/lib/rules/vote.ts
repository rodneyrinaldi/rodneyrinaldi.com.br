// CF, art. 14, § 1º: who must vote, who may, who may not yet. Simplified: age on the given day,
// no other situations (conscripts, loss of political rights).

export type VoteStatus = "não vota" | "facultativo" | "obrigatório";

export function ageOn(birth: Date, day: Date): number {
  let age = day.getFullYear() - birth.getFullYear();
  const before =
    day.getMonth() < birth.getMonth() ||
    (day.getMonth() === birth.getMonth() && day.getDate() < birth.getDate());
  if (before) age--;
  return age;
}

export function voteStatus(age: number, literate: boolean): VoteStatus {
  if (age < 16) return "não vota";
  if (age < 18) return "facultativo"; // c) maiores de dezesseis e menores de dezoito
  if (!literate) return "facultativo"; // a) analfabetos
  if (age >= 70) return "facultativo"; // b) maiores de setenta
  return "obrigatório"; // I) maiores de dezoito
}

/** Parses an <input type="date"> value as a local date. */
export function parseDateInput(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}
