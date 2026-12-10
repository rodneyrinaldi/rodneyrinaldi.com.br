// Masks the personal data a demo can recognise before text would go to a model (CF, art. 5º, LXXIX).
// Deliberately small: CPF, e-mail and Brazilian phone numbers. Runs only in the browser.

const CPF = /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g;
const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
const PHONE = /(?:\(\d{2}\)|\b\d{2})\s?9?\d{4}-?\d{4}\b/g;

export type Anonymized = { text: string; found: number };

export function anonymize(input: string): Anonymized {
  let found = 0;
  const swap = (label: string) => () => {
    found++;
    return `[${label}]`;
  };
  const text = input
    .replace(CPF, swap("cpf"))
    .replace(EMAIL, swap("e-mail"))
    .replace(PHONE, swap("telefone"));
  return { text, found };
}
