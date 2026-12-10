# rodneyrinaldi.com.br

Site pessoal de Rodney Rinaldi (OAB/SP 417.198): direito e tecnologia, e o Responsável Social como a
junção dos dois. Uma página só, estática, sem CMS, sem banco, sem rastreadores.

Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules + tokens · node:test · Playwright + axe.

## Rotinas

Requer Node 20.9 ou mais novo (testado no 24) e o Google Chrome instalado (para os testes de ponta a ponta).

| Rotina                      | Comando                | Observação                                                     |
| --------------------------- | ---------------------- | -------------------------------------------------------------- |
| Iniciar (primeira vez)      | `npm install`          | instala as dependências                                        |
| Executar em desenvolvimento | `npm run dev`          | abre em http://localhost:3000                                  |
| Parar                       | `Ctrl + C` no terminal | no Windows, se a porta continuar ocupada: `npx kill-port 3000` |
| Buildar                     | `npm run build`        | confere a configuração antes (`scripts/check-config.ts`)       |
| Executar o build            | `npm start`            | serve o build de produção em http://localhost:3000             |
| Conferir tudo               | `npm run check`        | formato, lint, tipos, testes, build e ponta a ponta            |

Outros comandos: `npm run lint`, `npm run typecheck`, `npm test` (unitários), `npm run test:e2e`
(Playwright no Chrome, computador e celular, com axe para acessibilidade), `npm run format`.

## Estrutura

```text
src/
  app/            layout, página inicial, /privacidade, 404, sitemap, robots, ícone
  components/
    layout/       cabeçalho (menu que acompanha a leitura), logo, rodapé, revelação ao rolar
    home/         uma pasta por dobra: Hero, Idea, Practice, Dictionary, Crafts, ForLaw, Projects, Case, Contact
    ui/           ícones, rótulos, selos e botões compartilhados
  lib/
    site.ts       autor, endereços e menu (fonte única)
    content/      textos da página inicial
    rules/        regras das demonstrações (anonimização, voto), com testes
    ui/           lógica de movimento e do menu, com testes
  styles/tokens.css   todos os valores visuais
  fonts/          fontes servidas pelo próprio domínio (licença OFL)
tests/unit/       node:test (regras, menu, voz e ética dos textos)
tests/e2e/        Playwright (página, menu, abas, cortina, sem JavaScript, acessibilidade, cabeçalhos)
docs/             requisitos, decisões, integrações, pendências, brainstorm
prototipo/        protótipo v4 aprovado (referência visual, não muda mais)
```

## Variáveis de ambiente

Nenhuma por enquanto. Se surgir alguma, criar `.env.example` com valores fictícios e guardar a cópia real em
`D:\Sincronizado\tecnologia\envs\rodneyrinaldi.com.br\`.
