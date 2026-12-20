# rodneyrinaldi.com.br

Site pessoal de Rodney Rinaldi, advogado (OAB/SP 417.198) e desenvolvedor. Uma página que mostra direito e
tecnologia lado a lado e apresenta o Responsável Social como a junção dos dois.

**Critério de tudo:** quem saiu daqui sente que conheceu uma pessoa que une direito e tecnologia, e não que
leu um currículo?

## Fontes de verdade (nesta ordem)

`docs/requisitos.md` → `docs/decisoes.md` → `prototipo/index.html` (v4, referência visual) → código.
Decisão registrada não se reabre sem o autor pedir. Mudança de comportamento atualiza `docs/requisitos.md`.

## Regras que não se negociam

- **Voz:** primeira pessoa, linguagem simples. Sem emojis. Sem o caractere travessão (use vírgula, ponto ou
  dois-pontos). O advogado fala formal; o dev fala em minúsculas.
- **Conteúdo:** o direito aparece sem áreas de atuação; referência legal, quando precisa, é a Constituição.
  A tecnologia é IA, agentes, RAG, MCP, evals. Textos do autor entram sem mudar palavras.
- **Ética da OAB:** nome e OAB sempre visíveis; sem preço, promessa de resultado, depoimento, captação ou a
  palavra "especialista". Serviços jurídicos só apontam para rodneyrinaldi.adv.br.
- **Privacidade:** sem rastreadores, cookies ou recursos de terceiros; fontes e ícones do próprio domínio;
  CSP restrita (`next.config.ts`). As demonstrações rodam só no navegador.
- **Sem blog e sem CMS:** o conteúdo mora no repositório.
- **Novidades:** landing pages soltas em `src/app/(novidades)/`, sem link a partir da página inicial
  (`docs/novidades.md`). Não são produtos. Criar ou alterar uma atualiza a seção "Landing pages" do README
  (endereço, assunto, criada em, alterada em).
- **Movimento:** o texto nunca depende de animação; sem JavaScript tudo aparece; `prefers-reduced-motion`
  desliga o movimento.

## Código

- Next.js App Router + TypeScript estrito. CSS Modules ao lado de cada componente e um único arquivo de
  tokens (`src/styles/tokens.css`): cor, fonte, canto, sombra e tempo só por token. Sem Tailwind.
- Código, identificadores e commits em inglês; textos do visitante em português (`src/lib/content/`).
- Lógica pura em `src/lib/` com teste em `tests/unit/`; comportamento da página em `tests/e2e/`.
- Antes de entregar: `npm run check`. Mudança visual relevante passa por capturas no computador e no
  celular antes de seguir.
- Commit e push só quando o autor pedir. Commits pequenos, por assunto.
- No Windows, `next start` pode deixar o processo vivo na porta: pare pelo PID.

## Supabase (D-026)

- Schema `rodneyrinaldi`, num banco compartilhado com outros projetos do autor. Módulo `src/lib/supabase.ts`, só no
  servidor; variáveis `SUPABASE_URL`, `SUPABASE_SECRET_KEY` e `SUPABASE_SCHEMA`. Teste real, só leitura:
  `npm run supabase:check`.
- Todo uso do Supabase passa por esse módulo e fica só nesse schema.
- Tabela nova vem em migração própria (`supabase/migracoes/`), que o autor roda no SQL Editor: RLS ativado, sem
  acesso para `anon` e `authenticated`, e `service_role` só com as operações necessárias.
- Nunca alterar outros schemas nem usar `drop` sem autorização do autor. Nunca mostrar a chave.
