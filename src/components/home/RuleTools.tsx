"use client";

import { useId, useState } from "react";
import { practice } from "@/lib/content/home";
import { anonymize } from "@/lib/rules/anonymize";
import { ageOn, parseDateInput, voteStatus } from "@/lib/rules/vote";
import { useHydrated } from "@/lib/ui/useHydrated";
import styles from "./RuleTools.module.css";

/** Masks CPF, e-mail and phone in the browser, as a RAG pipeline would before calling a model. */
export function AnonymizeTool() {
  const id = useId();
  const [value, setValue] = useState(practice.anonymizeSample);
  const { text, found } = anonymize(value);
  return (
    <div className={`${styles.tool} ${styles.one}`}>
      <label htmlFor={id}>{practice.anonymizeLabel}</label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoComplete="off"
      />
      <output htmlFor={id} aria-live="polite">
        {value ? text : "digite um texto"}
        <small>
          {found === 0
            ? "nenhum dado pessoal encontrado"
            : `${found} ${found > 1 ? "dados protegidos" : "dado protegido"} antes de ir para o modelo`}
        </small>
      </output>
    </div>
  );
}

/** Art. 14, § 1º as a tool: birth date and literacy give the voting status. */
export function VoteTool() {
  const birthId = useId();
  const literateId = useId();
  const [birth, setBirth] = useState(practice.voteSampleBirth);
  const [literate, setLiterate] = useState(true);
  // "today" is only known in the browser; render the answer after mounting to match the server HTML
  const today = useHydrated() ? new Date() : null;

  let answer = "escolha a data";
  let detail = "";
  const date = parseDateInput(birth);
  if (date && today) {
    const age = ageOn(date, today);
    if (age < 0) answer = "data no futuro";
    else {
      answer = `"${voteStatus(age, literate)}"`;
      detail = `${age} ${age === 1 ? "ano" : "anos"} hoje`;
    }
  }

  return (
    <div className={styles.tool}>
      <label htmlFor={birthId}>{practice.voteBirthLabel}</label>
      <label htmlFor={literateId}>{practice.voteLiterateLabel}</label>
      <input id={birthId} type="date" value={birth} onChange={(e) => setBirth(e.target.value)} />
      <select
        id={literateId}
        value={literate ? "1" : "0"}
        onChange={(e) => setLiterate(e.target.value === "1")}
      >
        <option value="1">sim</option>
        <option value="0">não</option>
      </select>
      <output htmlFor={`${birthId} ${literateId}`} aria-live="polite">
        {today ? answer : ""}
        {detail && <small>{detail}</small>}
      </output>
    </div>
  );
}
