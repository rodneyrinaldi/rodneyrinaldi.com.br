import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { author } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Este site só conta acessos, sem identificar ninguém. Sem rastreadores, sem cookies, sem formulários.",
  alternates: { canonical: "/privacidade" },
};

// Plain-language privacy policy (LGPD). Update it whenever anything about collection changes.
export default function Privacy() {
  return (
    <article className={`wrap ${styles.page}`}>
      <Eyebrow>Privacidade</Eyebrow>
      <h1 className="h2">Política de privacidade</h1>
      <p className="lead">Em poucas palavras: este site conta acessos, sem identificar você.</p>

      <h2>O que não existe aqui</h2>
      <ul>
        <li>Nenhum rastreador, pixel ou ferramenta de estatística de terceiros.</li>
        <li>Nenhum cookie.</li>
        <li>Nenhum formulário, cadastro ou login.</li>
        <li>Fontes e ícones servidos pelo próprio site, sem chamadas a outros serviços.</li>
      </ul>

      <h2>A contagem de acessos</h2>
      <p>
        Para saber quantas vezes o site é aberto, eu guardo, a cada acesso: a data e a hora, a página aberta e
        as partes da página inicial que apareceram na tela, se foi no celular ou no computador, e o site de
        onde veio a visita (só o domínio, como google.com).
      </p>
      <p>
        Não guardo endereço de rede, cookie, nome ou qualquer código que ligue um acesso a uma pessoa ou a
        outro acesso. Uso esses números só como totais.
      </p>

      <h2>As demonstrações</h2>
      <p>
        Os exemplos de &quot;Uma regra, duas linguagens&quot; funcionam no seu navegador. O texto que você
        digita para anonimizar e a data de nascimento do exemplo do voto não saem do seu aparelho e não são
        guardados.
      </p>

      <h2>A hospedagem</h2>
      <p>
        Como todo site, o servidor que entrega estas páginas registra dados técnicos das requisições, como o
        endereço de rede e o navegador, por um curto período, para segurança e funcionamento. Esses registros
        não são usados para identificar quem visita.
      </p>

      <h2>Links para outros sites</h2>
      <p>
        Os endereços citados aqui, como rodneyrinaldi.adv.br, rodneyrinaldi.dev.br e responsavel.social.br,
        têm as suas próprias políticas.
      </p>

      <h2>Quem responde</h2>
      <p>
        {author.name}, {author.oab}. Para falar sobre privacidade, use os canais da seção de contato.
      </p>

      <p className={styles.updated}>Atualizada em 20 de dezembro de 2026.</p>
    </article>
  );
}
