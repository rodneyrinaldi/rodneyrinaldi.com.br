# Brainstorm: rodneyrinaldi.com.br

Arquivo de trabalho do brainstorm (seção 9 do `sources/bootstrap-from-herdei.md`). Vamos editando juntos:
eu proponho, você responde nas linhas **Resposta:** ou risca o que não quiser. O que for fechado sobe para
a seção "Fechado" e depois vira decisão numerada.

Última atualização: 07/12/2026.

**Protótipos de prova** (arquivo único cada, abrir no navegador):

- `prototipo/index.html` (v1, 07/12): conceito "As mãos", todas as facetas. **Reprovado no visual** pelo autor
  ("ficou bem ruim").
- `prototipo/v2/index.html` (v2, 09/12): **só direito e tecnologia**, minimalista, moderno, jovem, direto.
  Ideia central: "uma regra, duas linguagens" (camada da lei e camada do código, com divisória arrastável;
  artigos de lei traduzidos em código; calculadora de prazo).
- `prototipo/v3/index.html` (v3, 09/12): ajustes do autor sobre a v2. O autor **aprovou**: a brincadeira
  com a dualidade, o tom formal para o advogado e tudo minúsculo para o dev, as comparações entre as duas
  áreas, a união das duas, "Coisas que eu fiz" e "Vamos conversar". O autor **reprovou**: a faixa
  verde-limão correndo. Mudanças da v3:
  - fontes Inter, Instrument Serif, Source Serif 4 e JetBrains Mono, embutidas no arquivo; paleta tinta
    com azul ultramar;
  - largura útil de 1120 px; menu fixo, com sombra e ícones (no celular, barra inferior com ícone sobre o
    rótulo);
  - logo em fluxo: rodneyrinaldi se divide em .adv e .dev e se junta em .br;
  - a faixa corrida deu lugar a um movimento mais sóbrio: as duas linhas que se desenham com a rolagem e
    viram uma;
  - nova seção "Para o direito", com o nicho (operadores do direito) e as vantagens;
  - "Dicionário" (petição inicial e pull request, vacatio legis e feature flag...) e um terceiro exemplo
    (maioridade);
  - contato com duas portas e canais; rodapé completo em azul forte.
- `prototipo/v4/index.html` (v4, 09/12): ajustes do autor sobre a v3.
  - logo `rodneyrinaldi.` com o ponto colado ao nome, `adv` e `dev` sem ponto, e depois `.br`;
  - na abertura, o lado da tecnologia virou um editor de código (Google Sans Code, numeração de linhas,
    cores de sintaxe); no celular, a cortina fica horizontal;
  - paleta no estilo dos apps do Google (azul, vermelho, amarelo e verde; superfícies claras; botões em
    pílula; cantos de 28 px) e as fontes Google Sans Flex e Google Sans Code;
  - o dicionário foi aprovado e ganhou dois pares (súmula e regra de lint, emenda e patch);
  - **Responsável Social** (responsavel.social.br e jogue.responsavel.social.br) entra como a
    **materialização da junção** das duas áreas, não como terceiro assunto: é onde as linhas do fluxo
    terminam, tem seção própria logo depois de "A ideia", aparece na soma "adv + dev =" e nos números.
  - ajustes do autor (09/12): o menu destaca o item da dobra na tela, com "Início" na primeira; nova
    ordem: o direito e a tecnologia (abertura), caminhos que se encontram, uma regra duas linguagens,
    dicionário, dois ofícios (seguido de "Para o direito"), coisas que eu fiz, **o case "Seus direitos em
    quadrinhos"** (desafio, solução, resultado) e contato; rodapé sóbrio em azul-marinho, sem a faixa
    colorida.
  - ajustes do autor (09/12): o direito aparece **sem áreas específicas** (saiu Família e Sucessões);
    quando precisa de referência, usa a **Constituição** (art. 5º caput, art. 5º LXXIX, art. 14 § 1º);
    a tecnologia foca na **atualidade: IA, agentes, RAG, MCP, evals** (editor da abertura, cartão dev,
    vantagens para o direito e dicionário).
- Endereço descoberto: blog.rodneyrinaldi.com.br já existe (linkado pelo Responsável Social).

---

## Fechado (diretivas do autor)

1. **Três domínios, três papéis.**
   - `rodneyrinaldi.adv.br`: o advogado.
   - `rodneyrinaldi.dev.br`: o desenvolvedor.
   - `rodneyrinaldi.com.br`: **a pessoa**. É este projeto.
2. **Único e isolado.** Sem CMS externo, sem booster-post, sem pacote de conteúdo. Todo o conteúdo mora no
   próprio repositório. Divulgação é manual e fora do site.
3. **Assunto:** as habilidades e os gostos do autor. Advocacia, desenvolvimento, cozinha, filosofia,
   marcenaria, música, ciências sociais, humanidades, carros antigos, e outros.
4. **Experiência:** página marcante e memorável, "irresistível e funcional" como o herdei. Design em
   camadas, com vídeos curtos, imagens e movimento.

---

## 1. A nova descrição (rascunho para você editar)

> **O que é:** o site pessoal de Rodney Rinaldi. Não é currículo nem portfólio: é um lugar para conhecer
> uma pessoa pelas coisas que ela faz e gosta, uma camada de cada vez.
>
> **Para quem:** quem cruzou com o meu nome (um cliente, um colega de código, alguém da cozinha ou da
> oficina, um amigo de amigo) e ficou curioso. Chega pelo celular, por um link que eu mandei ou pela busca.
>
> **Por quê:** o `.adv.br` e o `.dev.br` mostram uma parte de mim cada um, de propósito. Nenhum deles mostra
> que é a mesma pessoa que cozinha, lê filosofia, trabalha madeira e restaura carro. Aqui as partes se
> encontram.
>
> **Critério de tudo:** "Quem saiu daqui sente que conheceu uma pessoa, e não leu um currículo?"

**Resposta:**

### Slogan (escolha, misture ou reescreva)

- a) "Penso com as mãos."
- b) "Uma pessoa, muitas camadas."
- c) "Faço coisas. Algumas com código, outras com madeira."
- d) "Advogado, desenvolvedor, cozinheiro. E o resto."
- e) "Tudo o que eu faço é ofício."

**Resposta:**

---

## 2. A ideia central da home

O pedido tem duas tensões que a ideia precisa resolver: **muitos assuntos** sem virar uma lista, e
**muito movimento** sem perder o que o herdei tinha de bom (texto que não depende de animação, leve no
celular). Quatro conceitos:

### Conceito A: As mãos (recomendado)

Tudo o que você listou se faz com as mãos, até o que parece só cabeça: digitar código, escrever uma
petição, cortar cebola, aplainar madeira, tocar um acorde, apertar uma porca, virar a página de um livro.

- A home abre com **uma mão parada em fundo escuro**. Ao rolar, ela começa um gesto, e cada gesto revela
  uma camada.
- Cada faceta é uma **cena em camadas**: fundo (textura do ofício: madeira, inox, papel, couro do banco),
  meio (o vídeo curto das mãos fazendo), frente (o texto e um objeto recortado que passa por cima ao rolar).
- **Fio condutor** (equivalente ao caminho com o ponto vermelho do herdei): uma linha que é sempre a mesma
  coisa com outra forma. Um veio de madeira que vira linha de código, que vira o fio da faca, que vira a
  corda do violão, que vira a linha de texto.
- Por que funciona: é **seu e impossível de copiar**. Os vídeos são das suas mãos, filmados por você.
  Ninguém mais tem esse material.

### Conceito B: A bancada

Uma bancada vista de cima, como numa oficina. Sobre ela, objetos de todos os ofícios misturados: formão,
teclado, faca, vinil, chave de roda, um livro aberto. Ao rolar, a câmera desce sobre cada objeto e ele
"abre" a sua camada. Muito visual, ótimo como arte de compartilhamento, mas mais difícil de produzir
(depende de uma foto ou ilustração grande e muito bem feita).

### Conceito C: Estratos

A página como corte de terreno ou de um bolo de mil-folhas: você desce e atravessa camadas, cada uma com
cor, textura e ritmo próprios. Literalmente "design em layers". Mais abstrato e mais fácil de produzir,
menos pessoal.

### Conceito D: Um dia

A rolagem é um dia inteiro: café de manhã, código e direito durante o dia, oficina à tarde, cozinha à
noite, música e leitura de madrugada. A luz da página muda com a hora. Narrativo e caloroso, mas força uma
ordem nos assuntos que pode não ser verdadeira.

**Minha recomendação:** A, com a mecânica de camadas do C e, se quiser, a luz mudando do D como tempero.

**Resposta:**

---

## 3. As facetas

Proposta de agrupamento, para a home não virar uma lista de nove itens iguais. Três grupos, cada um com
uma "ferramenta" que o representa:

| Grupo                     | Facetas                                          | O que a cena mostra (ideia)                          | Para onde leva        |
| ------------------------- | ------------------------------------------------ | ---------------------------------------------------- | --------------------- |
| **Ofícios de cabeça**     | Advocacia, desenvolvimento                       | Mãos no teclado; mão sublinhando um texto            | `.adv.br` e `.dev.br` |
| **Ofícios de mão**        | Cozinha, marcenaria, carros antigos              | Faca na tábua; plaina tirando a fita; chave na porca | páginas próprias aqui |
| **Ofícios do pensamento** | Filosofia, música, ciências sociais, humanidades | Página virando; dedos num acorde                     | páginas próprias aqui |

Observações:

- Advocacia e desenvolvimento **aparecem**, mas como uma camada entre outras, e saem para os seus domínios.
  Isso também resolve a ética: este site não fala de serviços jurídicos, só diz "também sou advogado" e
  aponta para o `.adv.br`. Nada de chamada para contratar aqui.
- Quais são os "muitos outros" gostos? Liste aqui o que faltar, mesmo que pequeno. Os pequenos costumam
  ser os mais memoráveis.

**Resposta (facetas que faltam, agrupamento):**

---

## 4. O que torna "funcional", não só bonito

O herdei era irresistível porque **resolvia algo** (o simulador, o guia). Um site pessoal precisa de algo
equivalente, que faça a pessoa voltar ou mandar o link para alguém. Ideias por faceta, para escolher
poucas na primeira versão:

- **Cozinha:** receitas suas, no formato de cozinha de verdade (modo de cozinhar com a tela que não apaga,
  ingredientes que escalam pela quantidade de pessoas, passos grandes para ler de longe).
- **Marcenaria:** projetos feitos, com antes e depois e a lista de cortes; talvez uma calculadora simples
  de corte de chapa ou de tábuas.
- **Carros antigos:** a garagem: cada carro com a história, fotos do restauro e uma ficha.
- **Música:** o que você ouve e toca; uma estante de discos navegável.
- **Filosofia e humanidades:** uma estante de leituras com anotações curtas ("o que este livro mudou em mim").
- **Transversal:** um **caderno** de notas curtas, que você escreve à mão no repositório, misturando os
  assuntos. É o que mantém o site vivo sem CMS.
- **Contato:** "Por que você quer falar comigo?" com três portas: advocacia (vai para o `.adv.br`),
  desenvolvimento (vai para o `.dev.br`), outra coisa (formulário que só envia e-mail, como no herdei).

**Resposta (o que entra na v1):**

---

## 5. Camadas, vídeo e movimento: a linguagem

Proposta de regras, para o movimento ser marcante sem quebrar o que já sabemos:

- **Três planos em toda cena:** fundo (textura, se move devagar), meio (vídeo ou imagem, velocidade da
  rolagem), frente (objeto recortado e texto, se move mais rápido). O efeito de profundidade vem da
  diferença de velocidade.
- **Vídeos curtos:** 3 a 6 segundos, em loop, sem som, filmados de perto, luz lateral, fundo escuro.
  Mesmo enquadramento e mesma cor em todos, para parecerem uma série.
- **Peso:** cada vídeo em torno de 1 MB (AV1 ou WebM, com MP4 de reserva), com imagem fixa no lugar até
  carregar; só carrega quando está perto da tela. Com economia de dados ligada ou movimento reduzido,
  fica só a imagem fixa.
- **Herdado do herdei, sem negociar:** o texto nunca depende de animação; sem JavaScript tudo aparece;
  nada prende a rolagem; nada de rastreador.
- **Muda em relação ao herdei:** vídeo agora é permitido (no herdei era proibido), e o movimento pode ser
  mais ousado, porque o público não está em luto: está curioso.

**Resposta:**

---

## 6. Identidade (primeiras perguntas)

- Paleta própria, sem relação com o herdei? Sugestão: fundo escuro quente (carvão, não preto), com a cor
  de cada ofício entrando como luz (madeira, cobre, papel, verde de garagem antiga).
- Marca: suas iniciais "RR"? Uma assinatura manuscrita sua digitalizada seria forte e única.
- Fonte: uma serifada para os títulos (humanidades, livro) com uma sem serifa para o texto?
- Os três domínios devem parecer da mesma família (mesma marca, cores diferentes)?

**Resposta:**

---

## 7. Perguntas em aberto

1. Você tem ou consegue filmar os vídeos das mãos? Isso decide entre o conceito A e o C.
2. Existe foto sua que você goste? O site é pessoal; em algum momento o rosto aparece, ou é só pelas mãos?
3. Os sites `.adv.br` e `.dev.br` já existem ou serão feitos depois deste?
4. Tom de voz: o mesmo do herdei (primeira pessoa, sereno, sem emojis, sem travessão), ou mais solto e
   com humor, por ser pessoal?

## Fechamento (09/12/2026)

O protótipo v4 foi aprovado e é o único guardado, em `prototipo/index.html`. As versões v1 a v3 foram
apagadas. O projeto passou para o código (Next.js); as decisões estão em `docs/decisoes.md` e o escopo em
`docs/requisitos.md`.
