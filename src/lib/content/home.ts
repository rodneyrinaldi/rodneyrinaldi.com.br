// Texts of the home page, in the order of the folds. Reviewed by the author: change words only when asked.
// Voice: first person, simple language, no emojis, no long dash. Law in formal voice, developer in lowercase.
// Code lines use the «kind|text» markup from src/lib/code.ts.
import type { IconName } from "@/components/ui/icon-paths";
import { domains } from "@/lib/site";

export type Tone = "blue" | "red" | "yellow" | "green";

/* ---------- 0. Abertura ---------- */
export const hero = {
  lawEyebrow: "O direito",
  title: ["A lei explicada", "em", "linguagem", "simples."],
  devEyebrow: "// a tecnologia",
  file: "agente.ts",
  fileMeta: "rodney rinaldi · dev",
  code: [
    "«c|// a constituição, explicada por um agente»",
    '«k|import» { constituicao } «k|from» «s|"./direito"»',
    "",
    "«k|export const» agente = «f|criarAgente»({",
    "  contexto: «f|rag»(constituicao),",
    "  ferramentas: [«f|buscarArtigo», «f|citarFonte»],",
    '  linguagem: «s|"simples"»,',
    "  juridiques: «n|false»,",
    "})",
  ],
  devChips: ["ia generativa", "agentes", "rag"],
  hint: "Arraste: a mesma ideia em duas linguagens",
  handleLabel: "Mostrar mais direito ou mais código",
};

/* ---------- 1. A ideia ---------- */
export const idea = {
  eyebrow: "01 · A ideia",
  title: ["Dois caminhos que", "se encontram."],
  lead: "O direito me ensinou a ler com cuidado. A programação me ensinou a construir. Quando os dois caminham juntos, viram uma coisa concreta: direito explicado para todo mundo, num formato que funciona no celular de qualquer pessoa.",
  law: "Direito",
  dev: "tecnologia",
  meet: "responsavel.social.br",
  meetNote: "a junção, na prática: o case",
};

/* ---------- 2. Uma regra, duas linguagens ---------- */
export type LawPiece = { text: string; key?: string; br?: boolean };
export type CodeLine = { code: string; key?: string };

export type RuleExample = {
  id: string;
  tab: string;
  source: string;
  sourceMeta: string;
  article: string;
  law: LawPiece[];
  file: string;
  code: CodeLine[];
  tool?: "anonymize" | "vote";
  note: string;
};

export const practice = {
  eyebrow: "02 · Na prática",
  title: ["Uma regra,", "duas", "linguagens."],
  lead: "Lei bem escrita já é quase um algoritmo. Toque num trecho da Constituição para ver o código que faz a mesma coisa, do jeito que um sistema de IA precisaria seguir.",
  examples: [
    {
      id: "igualdade",
      tab: "Igualdade · art. 5º",
      source: "Constituição Federal",
      sourceMeta: "1988",
      article: "Art. 5º",
      law: [
        { key: "e1", text: "Todos são iguais perante a lei, sem distinção de qualquer natureza," },
        { key: "e2", text: "garantindo-se aos brasileiros e aos estrangeiros residentes no País" },
        {
          key: "e3",
          text: "a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade,",
        },
        { text: "nos termos seguintes:" },
      ],
      file: "igualdade.ts",
      code: [
        { code: "«c|// o modelo decide pelos fatos, não pela pessoa»" },
        { code: "«k|async function» «f|avaliar»(pedido: Pedido) {" },
        { key: "e1", code: "  «k|const» { nome, origem, genero, ...fatos } = pedido" },
        { key: "e1", code: "  «k|return» modelo.«f|decidir»(fatos)" },
        { code: "}" },
        { code: "" },
        { key: "e2", code: "«k|const» «f|protegido» = (p: Pessoa) =>" },
        { key: "e2", code: "  p.brasileiro || p.residenteNoPais" },
        { code: "" },
        { key: "e3", code: "«k|const» invioláveis = [" },
        { key: "e3", code: '  «s|"vida"», «s|"liberdade"», «s|"igualdade"»,' },
        { key: "e3", code: '  «s|"segurança"», «s|"propriedade"»,' },
        { key: "e3", code: "]" },
      ],
      note: "Simplificado: apagar campos não basta, porque outros dados podem carregar o mesmo viés. Por isso todo modelo precisa ser testado.",
    },
    {
      id: "dados",
      tab: "Dados pessoais · art. 5º, LXXIX",
      source: "Constituição Federal",
      sourceMeta: "Emenda 115/2022",
      article: "Art. 5º, LXXIX -",
      law: [
        { key: "d1", text: "é assegurado, nos termos da lei," },
        { key: "d2", text: "o direito à proteção dos dados pessoais," },
        { key: "d3", text: "inclusive nos meios digitais;" },
      ],
      file: "rag.ts",
      code: [
        { code: "«c|// responder com a lei, sem expor ninguém»" },
        { code: "«k|async function» «f|responder»(pergunta: «k|string») {" },
        { key: "d1", code: "  «k|const» trechos = «k|await» busca.«f|semelhantes»(" },
        { key: "d1", code: '    pergunta, { fonte: «s|"planalto.gov.br"» })' },
        { key: "d2", code: "  «k|const» contexto = trechos.«f|map»(«f|anonimizar»)" },
        { key: "d3", code: "  «k|return» llm.«f|gerar»({" },
        { key: "d3", code: "    pergunta: «f|anonimizar»(pergunta)," },
        { key: "d3", code: "    contexto," },
        { key: "d1", code: '    regra: «s|"cite o artigo de onde saiu"»,' },
        { code: "  })" },
        { code: "}" },
      ],
      tool: "anonymize",
      note: "Simplificado: a anonimização de exemplo só reconhece CPF, e-mail e telefone. Nada do que você digita sai do seu aparelho.",
    },
    {
      id: "voto",
      tab: "Voto · art. 14",
      source: "Constituição Federal",
      sourceMeta: "1988",
      article: "Art. 14, § 1º",
      law: [
        { text: "O alistamento eleitoral e o voto são:", br: true },
        { key: "v1", text: "I - obrigatórios para os maiores de dezoito anos;", br: true },
        { text: "II - facultativos para:", br: true },
        { key: "v2", text: "a) os analfabetos;", br: true },
        { key: "v3", text: "b) os maiores de setenta anos;", br: true },
        { key: "v4", text: "c) os maiores de dezesseis e menores de dezoito anos." },
      ],
      file: "voto.ts",
      code: [
        { code: "«c|// uma ferramenta que o agente pode chamar»" },
        { code: "«k|export const» voto = «f|ferramenta»({" },
        { code: '  descricao: «s|"o voto pela idade, CF art. 14"»,' },
        { code: "  «f|executar»({ idade, alfabetizado }) {" },
        { key: "v4", code: '    «k|if» (idade < «n|16») «k|return» «s|"não vota"»' },
        { key: "v4", code: '    «k|if» (idade < «n|18») «k|return» «s|"facultativo"»' },
        { key: "v2", code: '    «k|if» (!alfabetizado) «k|return» «s|"facultativo"»' },
        { key: "v3", code: '    «k|if» (idade >= «n|70») «k|return» «s|"facultativo"»' },
        { key: "v1", code: '    «k|return» «s|"obrigatório"»' },
        { code: "  }," },
        { code: "})" },
      ],
      tool: "vote",
      note: "Simplificado: usa a idade de hoje, não a do dia da eleição, e não trata de outras situações, como a dos conscritos.",
    },
  ] satisfies RuleExample[],
  anonymizeLabel: "texto com dados pessoais",
  anonymizeSample: "Sou o João, CPF 123.456.789-09, joao@exemplo.com, (11) 98765-4321",
  voteBirthLabel: "data de nascimento",
  voteLiterateLabel: "sabe ler e escrever",
  voteSampleBirth: "2009-03-15",
};

/* ---------- 3. Dicionário ---------- */
export const dictionary = {
  eyebrow: "03 · Dicionário",
  title: ["A mesma coisa,", "outro nome."],
  terms: [
    {
      law: "Petição inicial",
      dev: "prompt",
      why: "O resultado depende de como o pedido foi feito. Pedido vago, resposta vaga.",
    },
    {
      law: "Autos do processo",
      dev: "contexto",
      why: "Ninguém decide sem ler os autos. O modelo também não deveria responder sem o contexto.",
    },
    {
      law: "Fundamentação",
      dev: "grounding",
      why: "Toda conclusão precisa mostrar em que se apoia, com a fonte à vista.",
    },
    {
      law: "Procuração",
      dev: "permissões",
      why: "Diz exatamente o que o agente pode fazer em seu nome, e nada além disso.",
    },
    {
      law: "Súmula vinculante",
      dev: "system prompt",
      why: "Uma regra curta, escrita antes, que orienta todas as decisões seguintes.",
    },
    { law: "Precedente", dev: "few-shot", why: "Casos anteriores que mostram como decidir o próximo." },
    {
      law: "Parecer",
      dev: "eval",
      why: "Alguém testa com critério e diz se a resposta está certa antes de valer.",
    },
    {
      law: "Contrato",
      dev: "api",
      why: "Define o que cada lado entrega, e o que acontece quando alguém falha.",
    },
  ],
};

/* ---------- 4. Dois ofícios ---------- */
export const crafts = {
  eyebrow: "04 · O que eu faço",
  title: "Dois ofícios, uma pessoa.",
  law: {
    eyebrow: "Advocacia",
    title: "A lei, com clareza",
    text: "Antes de qualquer decisão, o senhor ou a senhora entende o que está acontecendo, o que a lei diz e quais são os caminhos possíveis.",
    chips: ["Orientação", "Consultoria", "Acompanhamento"],
    href: domains.adv,
  },
  dev: {
    eyebrow: "// desenvolvimento",
    title: "ia, agentes e rag",
    text: "modelos de linguagem que consultam a fonte certa antes de responder. agentes que usam ferramentas com limites claros, e cada passo fica registrado.",
    chips: ["llm", "agentes", "rag", "mcp", "evals"],
    href: domains.dev,
  },
  sum: { law: "adv", dev: "dev", result: "responsavel.social.br", note: "veja o case" },
};

/* ---------- 5. Para o direito ---------- */
export const forLaw = {
  eyebrow: "05 · Para o direito",
  title: ["Tecnologia feita por quem", "fala direito."],
  lead: "Quem trabalha com o direito precisa de tecnologia. Quase sempre, quem faz não conhece o dia a dia de um escritório. Eu conheço os dois lados. Hoje, isso quer dizer inteligência artificial que respeita sigilo, prazo e ética profissional.",
  audiences: [
    { label: "Advogados autônomos", icon: "user", tone: "blue" },
    { label: "Escritórios de advocacia", icon: "building", tone: "red" },
    { label: "Departamentos jurídicos", icon: "network", tone: "yellow" },
  ] satisfies { label: string; icon: IconName; tone: Tone }[],
  advantages: [
    {
      icon: "lang",
      tone: "blue",
      title: "Sem tradutor no meio",
      text: "Você descreve o problema na linguagem do direito. Eu entendo e construo a solução. Nada se perde entre o jurídico e o técnico.",
    },
    {
      icon: "book",
      tone: "red",
      title: "IA que mostra a fonte",
      text: "Assistentes com RAG que respondem a partir da lei e dos documentos do escritório, sempre dizendo de onde saiu cada trecho.",
    },
    {
      icon: "zap",
      tone: "yellow",
      title: "Agentes com limites",
      text: "Agentes que fazem o repetitivo, como triagem, organização de documentos e primeiras minutas, com revisão humana antes de qualquer coisa sair.",
    },
    {
      icon: "lock",
      tone: "green",
      title: "Sigilo e LGPD desde o início",
      text: "Dados de clientes fora do treinamento de modelos de terceiros, anonimização antes de qualquer envio e registro de cada acesso.",
    },
    {
      icon: "shield",
      tone: "blue",
      title: "Dentro das regras da OAB",
      text: "Ferramentas e conteúdos que respeitam o Código de Ética e o Provimento 205/2021. A responsabilidade continua sendo do profissional.",
    },
    {
      icon: "clock",
      tone: "red",
      title: "Avaliado antes de usar",
      text: "Cada assistente é testado com perguntas reais antes de entrar no dia a dia. Se não acerta, não vai para o escritório.",
    },
  ] satisfies { icon: IconName; tone: Tone; title: string; text: string }[],
};

/* ---------- 6. Projetos ---------- */
export type Project = {
  name: string;
  href: string;
  icon: IconName;
  tone: Tone;
  tags: string[];
  text: string;
  /** Points to a section of this page instead of another site. */
  internal?: boolean;
};

export const projects = {
  eyebrow: "06 · Projetos",
  title: "Coisas que eu fiz.",
  lead: "Lugares onde o direito e o código já trabalham juntos.",
  items: [
    {
      name: "enviar.app.br",
      href: domains.enviar,
      icon: "send",
      tone: "blue",
      tags: ["advocacia", "documentos", "segurança"],
      text: "Coleta segura de documentos para advogados. O cliente preenche e anexa pelo celular, sem senha, e o escritório recebe tudo organizado, com recibo e exclusão com protocolo.",
    },
    {
      name: "pesquisar.app.br",
      href: domains.pesquisar,
      icon: "search",
      tone: "green",
      tags: ["legislação", "texto limpo", "versões"],
      text: "Normas oficiais em texto limpo, com o original preservado e o histórico de versões, organizadas em cestas por assunto.",
    },
    {
      name: "herdei.adv.br",
      href: domains.herdei,
      icon: "scroll",
      tone: "red",
      tags: ["direito", "next.js", "simulador"],
      text: "Um assunto jurídico difícil explicado para quem não é do direito, com guia de dúvidas e um simulador.",
    },
    {
      name: "patinhas.adv.br",
      href: domains.patinhas,
      icon: "paw",
      tone: "blue",
      tags: ["direito", "pets", "plano de convivência"],
      text: "A vida com um pet, fase por fase, e o que a lei diz em cada uma. Para tutores, com um plano de convivência para combinar e imprimir.",
    },
    {
      name: "responsavel.social.br",
      href: domains.social,
      icon: "comic",
      tone: "yellow",
      tags: ["cidadania", "quadrinhos"],
      text: "Cidadania, direitos e deveres em histórias curtas. É o case desta página.",
    },
    {
      name: "jogue.responsavel.social.br",
      href: domains.game,
      icon: "game",
      tone: "green",
      tags: ["jogo", "celular", "sem cadastro"],
      text: "Jornadas em que cada escolha tem uma consequência, e cada consequência traz a base legal.",
    },
    {
      name: "rodneyrinaldi.adv.br",
      href: domains.adv,
      icon: "pen",
      tone: "blue",
      tags: ["advocacia"],
      text: "O escritório. Uma conversa para entender a sua situação, com a discrição que o assunto pede.",
    },
    {
      name: "rodneyrinaldi.dev.br",
      href: domains.dev,
      icon: "code",
      tone: "red",
      tags: ["ia", "agentes", "rag"],
      text: "O desenvolvimento. Inteligência artificial, agentes e sistemas para quem trabalha com o direito.",
    },
  ] satisfies Project[],
};

/* ---------- 7. O case ---------- */
export const caseStudy = {
  eyebrow: "07 · Case · Responsável Social",
  title: ["Seus direitos", "em quadrinhos."],
  lead: "Tudo o que esta página mostra, a lei lida com cuidado e o código que leva isso às pessoas, num projeto só. O Responsável Social não é um terceiro assunto: é a junção dos dois ofícios, materializada.",
  equation: { law: "Direito", dev: "código", result: "Responsável Social" },
  steps: [
    {
      icon: "info",
      tone: "red",
      kicker: "O desafio",
      title: "A lei não chega a quem mais precisa",
      text: "Direitos e deveres costumam vir em juridiquês, e quem mais precisa entender é quem menos tem acesso a um advogado.",
    },
    {
      icon: "merge",
      tone: "blue",
      kicker: "A solução",
      title: "Quadrinhos, trilhas e um jogo",
      text: "Histórias curtas com o Cinco e a turma, trilhas por tema e jornadas em que cada escolha mostra a base legal. Gratuito, sem cadastro e com fonte oficial.",
    },
  ] satisfies { icon: IconName; tone: Tone; kicker: string; title: string; text: string }[],
  result: {
    kicker: "O resultado",
    title: "Direito para todo mundo",
    stats: [
      { value: 61, label: "aulas" },
      { value: 9, label: "trilhas" },
      { value: 2, label: "jornadas" },
      { value: 0, label: "cadastros" },
    ],
  },
  comics: {
    href: domains.social,
    title: "Cidadania em histórias curtas",
    text: "Cidadania, direitos e deveres em histórias curtas com o Cinco e a turma. Sem juridiquês, sem enrolação e sem frescura.",
    facts: [
      { icon: "scroll", label: "9 trilhas" },
      { icon: "book", label: "61 aulas" },
      { icon: "cap", label: "palestras para escolas" },
    ] satisfies { icon: IconName; label: string }[],
    go: "Ler os quadrinhos",
    imageAlt:
      "Lousa com a frase Seus direitos em quadrinhos e o personagem Cinco, de camiseta com o número 5. Abaixo: o 5 é do art. 5º da Constituição, os direitos de toda pessoa.",
  },
  game: {
    href: domains.game,
    title: "Você decide. A lei explica.",
    text: 'Jornadas para jovens, como "Da balada ao processo" e "Fiz 18, e agora?". Cada escolha tem uma consequência, e cada consequência traz a base legal.',
    facts: [
      { icon: "phone", label: "feito para o celular" },
      { icon: "lock", label: "sem login e sem cadastro" },
    ] satisfies { icon: IconName; label: string }[],
    go: "Jogar uma jornada",
    imageAlt:
      "Jornadas: você decide, a lei explica. Jogos curtos de educação cidadã, direto no celular, sem login, com os personagens do Responsável Social.",
  },
  why: [
    {
      icon: "scroll",
      tone: "blue",
      title: "Do direito, o conteúdo",
      text: "Cada história e cada consequência apoiadas na lei, com a fonte oficial ao alcance de um toque.",
    },
    {
      icon: "code",
      tone: "green",
      title: "Da tecnologia, o alcance",
      text: "Funciona no celular e com conexão ruim. O que a pessoa faz no jogo fica só no aparelho dela.",
    },
    {
      icon: "heart",
      tone: "red",
      title: "Para todo mundo",
      text: "Estudantes, educadores e quem nunca abriu uma lei. Sem custo, sem cadastro, sem juridiquês.",
    },
  ] satisfies { icon: IconName; tone: Tone; title: string; text: string }[],
};

/* ---------- 8. Quem sou ---------- */
// The law sentences are the author's own, from rodneyrinaldi.adv.br/quem-sou. The developer line is a draft.
// Education and experience come from the author's résumé, reorganised (09/12/2026), newest first.
export type Track = "direito" | "tecnologia";

export const profile = {
  eyebrow: "08 · Quem sou",
  name: "Rodney Rinaldi",
  roles: { law: "Advogado", dev: "desenvolvedor" },
  photoAlt: "Rodney Rinaldi",
  law: [
    "Sou advogado e desenvolvedor.",
    "Acredito que ninguém deveria sair de uma conversa com um advogado sabendo menos do que entrou. Por isso explico antes de decidir e transformo problemas grandes em passos simples.",
  ],
  dev: "no código, faço o mesmo: ia que mostra a fonte, agentes com limites e sistemas que qualquer pessoa consegue usar.",
  since: [
    { year: "1988", label: "na tecnologia", track: "tecnologia" },
    { year: "2019", label: "na advocacia", track: "direito" },
  ] satisfies { year: string; label: string; track: Track }[],
  experienceTitle: "Trajetória",
  experience: [
    {
      role: "Advogado",
      org: "Rodney Rinaldi Advocacia",
      period: "2019 até hoje",
      track: "direito",
      points: ["Escritório próprio em São Paulo, OAB/SP 417.198."],
    },
    {
      role: "Gerente de Projetos e Arquiteto de Soluções",
      org: "Direta Consultoria",
      period: "2017 até hoje",
      track: "tecnologia",
      points: [
        "Gerência de projetos, desenvolvimento de produtos, gestão de clientes e inteligência de mercado.",
        "Projetos em empresas multinacionais, nos segmentos de serviços e indústria farmacêutica.",
      ],
    },
    {
      role: "Coordenador de Informações de Atendimento ao Cliente",
      org: "Bayer HealthCare",
      period: "2011 a 2017",
      track: "tecnologia",
      points: [
        "Representante local do projeto Salesforce: documentação técnica, suporte, treinamento e interface com a equipe global na Alemanha.",
        "Data warehouse e business intelligence do contact center.",
      ],
    },
    {
      role: "Gerente de Pré-vendas",
      org: "Allen Informática",
      period: "2010",
      track: "tecnologia",
      points: [],
    },
    {
      role: "Gerente de Projetos e Arquiteto de Soluções",
      org: "Direta Consultoria",
      period: "2003 a 2011",
      track: "tecnologia",
      points: [
        "Projetos em grandes multinacionais dos segmentos bancário, de serviços, bens duráveis, alimentício e farmacêutico.",
        "Atendimento, farmacovigilância e reembolso integrados ao JD Edwards no recall do Arcoxia.",
      ],
    },
    {
      role: "Gerente de Projetos",
      org: "Plusoft Informática",
      period: "1993 a 2003",
      track: "tecnologia",
      points: [
        "42 projetos em 35 grandes empresas multinacionais.",
        "Sistema de atendimento e farmacovigilância implantado em uma semana no recall da pílula de farinha.",
        "Produto para a indústria farmacêutica que levou o nicho de 1 para 12 grandes contas.",
      ],
    },
    {
      role: "Analista Desenvolvedor Sênior",
      org: "Fundação Faculdade de Medicina da USP",
      period: "1988 a 1993",
      track: "tecnologia",
      points: [
        "Sistema do pronto-socorro do Hospital das Clínicas, com 3.000 pacientes por dia.",
        "Catalogação da produção científica dos docentes da FMUSP (CEDEM).",
        "Apuração do processo seletivo da residência médica reduzida de duas semanas para duas horas.",
        "Gestão de eventos do Centro de Convenções Rebouças.",
      ],
    },
  ] satisfies { role: string; org: string; period: string; track: Track; points: string[] }[],
  educationTitle: "Formação",
  education: [
    {
      course: "Pós-graduação em Gestão de Projetos e Portfólios",
      school: "Universidade Anhembi Morumbi",
      years: "2017 a 2018",
      track: "tecnologia",
    },
    {
      course: "Pós-graduação em Direito Processual Civil",
      school: "Escola Paulista de Direito",
      years: "2016 a 2017",
      track: "direito",
    },
    {
      course: "Pós-graduação em Direito da Comunicação Digital, do Consumidor e Civil",
      school: "Centro Universitário FMU",
      years: "2015 a 2016",
      track: "direito",
      thesis:
        "As relações educacionais na sociedade da informação e a proteção conferida pela política nacional de proteção ao consumidor.",
    },
    {
      course: "MBA em Gestão Estratégica de Negócios",
      school: "Anhanguera Educacional",
      years: "2013 a 2014",
      track: "tecnologia",
      thesis: "Gerenciamento ágil de projetos com foco na indústria farmacêutica.",
    },
    {
      course: "Bacharelado em Direito",
      school: "Anhanguera Educacional",
      years: "2007 a 2011",
      track: "direito",
      thesis:
        'Licitações públicas e a figura do "carona": o ente público que aproveita a licitação feita por outro.',
    },
    {
      course: "Bacharelado em Engenharia Mecânica",
      school: "Universidade Santa Cecília",
      years: "1988 a 1992",
      track: "tecnologia",
    },
  ] satisfies { course: string; school: string; years: string; track: Track; thesis?: string }[],
  thesisLabel: "Trabalho de conclusão",
};

/* ---------- 9. Contato ---------- */
export const contact = {
  eyebrow: "09 · Contato",
  title: ["Vamos conversar?", "Escolha a porta."],
  lead: "Cada assunto tem o seu endereço. Assim a conversa já começa no lugar certo, com o tom certo.",
  law: {
    title: "Tenho uma questão jurídica",
    text: "Uma conversa para entender a sua situação, com a discrição que o assunto pede.",
    href: domains.adv,
  },
  dev: {
    title: "tenho um projeto de software",
    text: "me conta o problema. se envolve ia e o mundo jurídico, melhor ainda.",
    href: domains.dev,
  },
  channelsLabel: "Ou por aqui:",
  talks: { label: "Palestras no Responsável Social", href: domains.social },
};

export const footer = {
  about:
    "Advogado e desenvolvedor. Direito e tecnologia para quem trabalha com o direito, e para todo mundo no Responsável Social.",
  privacyNote: "Sem rastreadores, sem cookies",
  disclaimer: "Conteúdo informativo; não constitui consulta jurídica.",
  ghost: ["direito", "&&", "código"],
};
