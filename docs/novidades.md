# Novidades (landing pages)

Uma landing page é um endereço solto do site, como rodneyrinaldi.com.br/curriculo, para uma atividade do autor
que mereça página própria. Não é produto e não é seção: a página inicial e o menu nunca apontam para ela. Quem
chega, chega pelo endereço enviado ou divulgado à mão (D-021).

## Como criar uma

1. **Registrar** em `src/lib/landings.ts`: `slug` (o endereço), `title`, `description`, `about` (do que se
   trata, em uma linha), `published: false`, `created` e `updated`.
2. **Atualizar o README**, seção "Landing pages": endereço completo, do que se trata, data de criação, data de
   alteração e situação (rascunho ou publicada). Toda alteração na página muda `updated` no registro e no
   README. O teste confere as duas pontas.
3. **Escrever o conteúdo** em `src/lib/content/<slug>.ts`. Campo ainda sem texto do autor entra com
   `pending("o que falta")`: a página mostra uma caixa tracejada com a dica.
4. **Criar a página** em `src/app/(novidades)/<slug>/page.tsx`, com `export const metadata =
landingMetadata(landing("<slug>"))`. A página se envolve em `<LandingShell>`: barra só com o
   logo, na cor da página (`className` com o fundo da página), ações à direita (`actions`) e rodapé curto com
   nome e OAB. Estilos em `page.module.css` ao lado, só com tokens.
5. **Registrar o conteúdo no teste** `tests/unit/landings.test.ts` (objeto `content`) e, se a página tiver
   comportamento, um teste em `tests/e2e/`.
6. **Publicar** trocando `published` para `true` quando não houver mais `pending`. O teste bloqueia a
   publicação com campo a preencher. Publicada, a página entra no sitemap e deixa de ter `noindex`; no README, a situação passa a
   "publicada".

## Regras

- As mesmas da página inicial: voz, ética da OAB (nome e OAB visíveis, sem preço, promessa, depoimento ou
  "especialista"), privacidade e nenhum recurso de outro domínio.
- Nenhum link para a landing page a partir da página inicial, do menu ou do rodapé (teste).
- A landing page pode apontar para a página inicial pelo logo.
