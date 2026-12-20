# rodneyrinaldi.com.br

Site pessoal de Rodney Rinaldi (OAB/SP 417.198): direito e tecnologia, e o Responsável Social como a
junção dos dois. Uma página só, estática, sem CMS, sem rastreadores.
`/status` mostra os totais anônimos de acesso, guardados no Supabase (D-027), sem link e fora dos buscadores.

Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules + tokens · node:test · Playwright + axe.

## Rotinas

Requer Node 20.9 ou mais novo (testado no 24) e o Google Chrome instalado (para os testes de ponta a ponta).

| Rotina                      | Comando                  | Observação                                                     |
| --------------------------- | ------------------------ | -------------------------------------------------------------- |
| Iniciar (primeira vez)      | `npm install`            | instala as dependências                                        |
| Executar em desenvolvimento | `npm run dev`            | abre em http://localhost:3000                                  |
| Parar                       | `Ctrl + C` no terminal   | no Windows, se a porta continuar ocupada: `npx kill-port 3000` |
| Buildar                     | `npm run build`          | confere a configuração antes (`scripts/check-config.ts`)       |
| Executar o build            | `npm start`              | serve o build de produção em http://localhost:3000             |
| Testar o Supabase           | `npm run supabase:check` | conexão real, só leitura; precisa do `.env.local`              |
| Conferir tudo               | `npm run check`          | formato, lint, tipos, testes, build e ponta a ponta            |

Outros comandos: `npm run lint`, `npm run typecheck`, `npm test` (unitários), `npm run test:e2e`
(Playwright no Chrome, computador e celular, com axe para acessibilidade), `npm run format`.

## Landing pages

Páginas soltas do site, sem link a partir da página inicial (`docs/novidades.md`). Toda landing page nova ou
alterada atualiza esta tabela; o teste `tests/unit/landings.test.ts` confere.

| Endereço                                          | Do que se trata                                                                          | Criada em  | Alterada em | Situação |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------- | ----------- | -------- |
| https://rodneyrinaldi.com.br/curriculo            | Currículo consolidado: tudo do direito e da tecnologia                                   | 11/12/2026 | 11/12/2026  | rascunho |
| https://rodneyrinaldi.com.br/curriculo-advogado   | Currículo de advogado: o direito e o que serve a ele, como a gestão de projetos          | 11/12/2026 | 11/12/2026  | rascunho |
| https://rodneyrinaldi.com.br/curriculo-tecnologia | Currículo de tecnologia: desenvolvimento, arquitetura, nuvem, dados e gestão de projetos | 11/12/2026 | 11/12/2026  | rascunho |

## Estrutura

```text
src/
  app/            layout raiz, 404, sitemap, robots, ícone
    (site)/       página inicial e /privacidade, com menu e rodapé
    (novidades)/  landing pages soltas, uma pasta por endereço (docs/novidades.md)
  components/
    layout/       cabeçalho (menu que acompanha a leitura), logo, rodapé, revelação ao rolar
    home/         uma pasta por dobra: Hero, Idea, Practice, Dictionary, Crafts, ForLaw, Projects, Case, Contact
    landing/      moldura das landing pages e botão de imprimir
    ui/           ícones, rótulos, selos e botões compartilhados
  lib/
    site.ts       autor, endereços e menu (fonte única)
    supabase.ts   única porta para o Supabase, só no servidor
    landings.ts   registro das landing pages (endereço, rascunho ou publicada)
    content/      textos da página inicial e de cada landing page
    rules/        regras das demonstrações (anonimização, voto), com testes
    ui/           lógica de movimento e do menu, com testes
  styles/tokens.css   todos os valores visuais
  fonts/          fontes servidas pelo próprio domínio (licença OFL)
tests/unit/       node:test (regras, menu, voz e ética dos textos)
tests/e2e/        Playwright (página, menu, abas, cortina, sem JavaScript, acessibilidade, cabeçalhos)
supabase/migracoes/  SQL que o autor roda no SQL Editor
docs/             requisitos, decisões, novidades, integrações, pendências, brainstorm
prototipo/        protótipo v4 aprovado (referência visual, não muda mais)
```

## Variáveis de ambiente

`SUPABASE_URL`, `SUPABASE_SECRET_KEY` e `SUPABASE_SCHEMA`, só no servidor. Modelo em `.env.example`; os valores
reais ficam no `.env.local`, fora do Git, com cópia em
`D:\Sincronizado\tecnologia\envs\rodneyrinaldi.com.br\`. Sem elas a conexão fica inativa e o site funciona
normalmente. Na hospedagem, cadastrar as três em produção e publicar de novo.
