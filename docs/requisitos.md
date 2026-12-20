# Requisitos

Atualizado em 20/12/2026. Toda mudança de comportamento do site atualiza este arquivo.

## O que é

Site pessoal de Rodney Rinaldi, advogado (OAB/SP 417.198) e desenvolvedor, em rodneyrinaldi.com.br. Uma página
só, que mostra o direito e a tecnologia lado a lado e o Responsável Social como a junção dos dois. Os serviços
ficam nos domínios próprios: rodneyrinaldi.adv.br (advocacia) e rodneyrinaldi.dev.br (desenvolvimento).

## Para quem

Quem quer conhecer o autor; operadores do direito (advogados autônomos, escritórios, departamentos jurídicos)
que procuram tecnologia feita por quem conhece o direito.

## Página inicial, na ordem

1. **Abertura (Início):** "A lei explicada em linguagem simples", com nome e OAB, e um editor de código
   (agente com RAG sobre a Constituição). Uma cortina separa os dois lados: vertical no computador, arrastada
   com o mouse ou o teclado; horizontal no celular, arrastada só pela alça.
2. **A ideia:** "Dois caminhos que se encontram", com as linhas do direito e da tecnologia desenhadas pela
   rolagem e chegando ao Responsável Social.
3. **Uma regra, duas linguagens:** três artigos da Constituição (art. 5º caput, art. 5º LXXIX, art. 14 § 1º)
   ao lado do código equivalente; tocar um trecho acende o par. Demonstrações: anonimização de CPF, e-mail e
   telefone; situação do voto pela idade. Sem JavaScript, os três exemplos aparecem em sequência.
4. **Dicionário:** oito pares de termos do direito e da IA.
5. **Dois ofícios:** advocacia e desenvolvimento (IA, agentes, RAG), e a soma "adv + dev = responsavel.social.br".
6. **Para o direito:** públicos e seis vantagens.
7. **Projetos:** enviar.app.br, pesquisar.app.br, herdei.adv.br, patinhas.adv.br, responsavel.social.br,
   jogue.responsavel.social.br, rodneyrinaldi.adv.br e rodneyrinaldi.dev.br.
8. **O case:** "Seus direitos em quadrinhos" (Responsável Social): desafio, solução, resultado, os dois sites
   e por que é a junção.
9. **Quem sou:** foto, nome, OAB, as duas funções e a apresentação do autor; marcos "desde 1988 na
   tecnologia" e "desde 2019 na advocacia"; trajetória profissional e formação em linhas do tempo, cada item
   marcado como direito ou tecnologia. Sem link para o .adv.br e sem áreas de atuação.
10. **Contato:** uma porta para cada assunto (.adv e .dev) e canais (palestras, GitHub; LinkedIn e e-mail
    quando informados).

Outras páginas: `/privacidade` (política em linguagem simples), `/status` (totais de acesso) e a página 404.

A 404 é fixa e igual para qualquer endereço errado (D-028): explica, leva de volta e alerta sobre links recebidos em
nome do autor. Nunca mostra, guarda nem envia o endereço digitado; responde com status 404, cabeçalhos de segurança,
noindex e sem endereço canônico; não cita páginas sem link, como os currículos e a `/status`.

## Novidades (landing pages)

Páginas soltas, cada uma no seu endereço (rodneyrinaldi.com.br/<endereço>), para qualquer atividade do autor que
ele julgue importante. Não são produtos e não formam uma seção do site: a página inicial e o menu nunca apontam
para elas. Cada uma tem uma moldura própria, sem menu: uma barra só com o logo, na mesma cor da página, com as
ações da página (como imprimir) à direita na mesma linha, e um rodapé curto com nome, OAB e a política de
privacidade. Enquanto está em rascunho, fica fora do sitemap e marcada para os buscadores não
indexarem; só vai para o sitemap depois de publicada, e não pode ser publicada com campos a preencher. Como
criar uma: `docs/novidades.md`.

- **Currículo, em três versões e com uma base só (D-024):** cada item diz a que versão serve; o que serve aos
  dois lados (como a gestão de projetos) aparece nas duas.
  - `/curriculo`: consolidado, com tudo.
  - `/curriculo-advogado`: o direito (advocacia, paralegal, formação jurídica, mediação) e a gestão.
  - `/curriculo-tecnologia`: desenvolvimento, arquitetura, nuvem, dados, a gestão e as empresas atendidas.

  Cada versão tem foto, nome, OAB e cidade; resumo; experiência; projetos relevantes; formação; cursos e
  certificações; competências; idiomas; endereços e a frase de Voltaire. Nunca endereço residencial, telefone
  ou e-mail pessoal (teste). Botão para imprimir ou salvar em PDF; na impressão saem a barra e o rodapé.

## Navegação

Cabeçalho fixo com o logo em fluxo (rodneyrinaldi. → adv/dev → .br) e o menu: Início, A ideia, Ofícios,
Projetos, O case, Quem sou, Contato. O item da dobra na tela fica destacado (A ideia vale para ideia, regras e
dicionário; Ofícios para os dois ofícios e "Para o direito"). No fim da página vale Contato. No celular o menu
vira uma barra inferior.

## Identidade

Paleta no estilo dos apps do Google (azul, vermelho, amarelo, verde, superfícies claras), botões em pílula,
cantos de 28 px nos cartões. Fontes: Google Sans Flex, Google Sans Code, Instrument Serif e Source Serif 4, todas
OFL e servidas pelo próprio domínio. Rodapé azul-marinho escuro e sóbrio.

## Fora do escopo

Blog, CMS, formulário, área logada.

## Contagem de acessos (D-027)

Anônima, no Supabase do autor (D-026): data e hora, página aberta ou parte da home alcançada, celular ou
computador e domínio de origem. Sem IP, cookie ou identificador. Robôs, desenvolvimento, builds locais e prévias
não contam. As landing pages não contam, para a `/status` não revelar os endereços.

`/status` mostra só os totais: aberta a quem tem o endereço, sem link, fora do sitemap e com noindex. Um painel do
autor lê esse HTML, então as classes `status_*` são um contrato e não mudam. Sem banco ou com erro, a página
responde 200 com um aviso.

## Qualidade

Acessibilidade WCAG 2 AA verificada por axe; funciona sem JavaScript; respeita movimento reduzido; nenhum
recurso de outro domínio; cabeçalhos de segurança (CSP, nosniff, frame-ancestors).
