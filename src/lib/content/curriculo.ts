// Currículo: one set of data, three landing pages (D-024). Every item says which versions it serves:
// "direito" (/curriculo-advogado), "tecnologia" (/curriculo-tecnologia) or both; /curriculo shows all.
// Sources: the author's résumés in sources/ (2022 to 2025, kept out of the repository) and the "Quem sou"
// data (12/2026), which wins where they differ. No address, phone or personal e-mail: the site never shows them.
import { pending, type Pending } from "@/lib/landings";
import { domains, author } from "@/lib/site";
import type { Track } from "./home";

export type Audience = "direito" | "tecnologia";
export type CvVariant = "geral" | Audience;
type Text = string | Pending;

/** Which versions an item serves. The general résumé shows every item. */
type For = Audience[];
const both: For = ["direito", "tecnologia"];
const law: For = ["direito"];
const tech: For = ["tecnologia"];

type Point = { text: string; for?: For };
type Item = { title: string; org: string; period: string; track: Track; for: For; points: Point[] };
type Entry = { text: Text; for: For };
type Group = { title: string; track: Track; for: For; items: Entry[] };

const data = {
  experience: [
    {
      title: "Advogado",
      org: "Rodney Rinaldi Advocacia",
      period: "2019 até hoje",
      track: "direito",
      for: law,
      points: [
        { text: "Escritório próprio em São Paulo, OAB/SP 417.198." },
        { text: "Atuação judicial e consultiva, do primeiro grau aos tribunais superiores." },
      ],
    },
    {
      title: "Gerente de Projetos e Arquiteto de Soluções",
      org: "Direta Consultoria",
      period: "2017 até hoje",
      track: "tecnologia",
      for: both,
      points: [
        {
          text: "Gerência de projetos, desenvolvimento de produtos, gestão de clientes e inteligência de mercado.",
        },
        { text: "Projetos em empresas multinacionais, nos segmentos de serviços e indústria farmacêutica." },
      ],
    },
    {
      title: "Paralegal",
      org: "Escritório Andrea Rodrigues",
      period: "2011 a 2021",
      track: "direito",
      for: law,
      points: [
        { text: "Organização e controle dos processos e dos clientes do escritório." },
        { text: "Redação de contratos, minutas e pareceres contratuais." },
        { text: "Manuais e treinamentos sobre o Código de Defesa do Consumidor." },
        { text: "Assessoria contratual a empresas de tecnologia e de desenvolvimento de sistemas." },
      ],
    },
    {
      title: "Coordenador de Atendimento ao Cliente, CRM e BI",
      org: "Bayer HealthCare",
      period: "2011 a 2017",
      track: "tecnologia",
      for: tech,
      points: [
        {
          text: "Representante local do projeto Salesforce no Brasil: documentação técnica, suporte, treinamento e interface com a equipe global na Alemanha.",
        },
        { text: "Data warehouse e business intelligence do contact center." },
        {
          text: "Central de atendimento de serviços veterinários no SAP CRM, migrada depois para o Salesforce.",
        },
      ],
    },
    {
      title: "Gerente de Pré-vendas",
      org: "Allen Informática",
      period: "2010",
      track: "tecnologia",
      for: tech,
      points: [],
    },
    {
      title: "Gerente de Contas e Projetos",
      org: "Direta Consultoria",
      period: "2003 a 2011",
      track: "tecnologia",
      for: both,
      points: [
        {
          text: "Projetos de atendimento a clientes para Alexion e Merck Sharp & Dohme no Brasil, México, Chile e Argentina, no prazo e no orçamento.",
        },
        { text: "Projetos para Pepsico Brasil, Bristol-Myers e Byk-Altana." },
        {
          text: "Interfaces do contact center com a força de vendas e o faturamento, com 50% a mais de eficiência nos processos.",
          for: tech,
        },
        {
          text: "Bancos de dados Oracle de Hilton Hotéis, Serma, Spread Teleinformática, Medcard Saúde e São Roque Internet.",
          for: tech,
        },
      ],
    },
    {
      title: "Gerente de Projetos e CRM",
      org: "Plusoft Informática",
      period: "1993 a 2003",
      track: "tecnologia",
      for: both,
      points: [
        { text: "42 projetos em 35 grandes empresas multinacionais." },
        { text: "Nicho da indústria farmacêutica ampliado de 1 para 12 grandes contas em cinco anos." },
        { text: "Líder de desenvolvimento da aplicação para contact centers.", for: tech },
        { text: "Integração das plataformas e-Pharma de farmácias com o ERP JD Edwards e o CRM.", for: tech },
      ],
    },
    {
      title: "Analista Desenvolvedor Sênior",
      org: "Fundação Faculdade de Medicina da USP",
      period: "1988 a 1993",
      track: "tecnologia",
      for: tech,
      points: [
        { text: "Sistema do pronto-socorro do Hospital das Clínicas, com 3.000 pacientes por dia." },
        { text: "Catalogação da produção científica dos docentes da FMUSP (CEDEM)." },
        {
          text: "Apuração do processo seletivo da residência médica reduzida de duas semanas para duas horas.",
        },
        { text: "Gestão de eventos do Centro de Convenções Rebouças." },
      ],
    },
  ] satisfies Item[],

  projects: [
    {
      title: "Recalls farmacêuticos",
      org: "Schering (Microvlar, 1998) e Merck Sharp & Dohme (Vioxx, 2004; Arcoxia, 2008)",
      period: "1998 a 2008",
      track: "tecnologia",
      for: both,
      points: [
        {
          text: "Gestão de crise com diretorias, Anvisa e departamentos jurídicos, do planejamento à implantação.",
        },
        {
          text: "Sistema de atendimento e farmacovigilância implantado em uma semana no caso da pílula de farinha.",
        },
        {
          text: "Integração do faturamento, do e-Pharma e do atendimento com o JD Edwards: reembolso automático a consumidores e farmácias em até dois minutos.",
          for: tech,
        },
      ],
    },
    {
      title: "Atendimento a clientes em quatro países",
      org: "Merck Sharp & Dohme",
      period: "2002 a 2006",
      track: "tecnologia",
      for: both,
      points: [
        {
          text: "Chile em 2002, México em 2004, Brasil em 2005 e Argentina em 2006, no prazo e no orçamento.",
        },
      ],
    },
    {
      title: "Data warehouse e BI do contact center veterinário",
      org: "Bayer, com a equipe global na Alemanha",
      period: "2015",
      track: "tecnologia",
      for: tech,
      points: [{ text: "Migração do Orbium para o SAP CRM e, depois, para o Salesforce." }],
    },
  ] satisfies Item[],

  education: [
    {
      title: "Pós-graduação em Gestão de Projetos e Portfólios",
      org: "Universidade Anhembi Morumbi",
      period: "2017 a 2018",
      track: "tecnologia",
      for: both,
      points: [],
    },
    {
      title: "Pós-graduação em Direito Processual Civil",
      org: "Escola Paulista de Direito",
      period: "2016 a 2017",
      track: "direito",
      for: law,
      points: [],
    },
    {
      title: "Pós-graduação em Direito da Comunicação Digital, do Consumidor e Civil",
      org: "Centro Universitário FMU",
      period: "2015 a 2016",
      track: "direito",
      for: law,
      points: [
        {
          text: "Trabalho de conclusão: as relações educacionais na sociedade da informação e a proteção conferida pela política nacional de proteção ao consumidor.",
        },
      ],
    },
    {
      title: "MBA em Gestão Estratégica de Negócios",
      org: "Anhanguera Educacional",
      period: "2013 a 2014",
      track: "tecnologia",
      for: both,
      points: [
        { text: "Trabalho de conclusão: gerenciamento ágil de projetos com foco na indústria farmacêutica." },
      ],
    },
    {
      title: "Bacharelado em Direito",
      org: "Anhanguera Educacional (Uniban)",
      period: "2007 a 2011",
      track: "direito",
      for: law,
      points: [
        {
          text: 'Trabalho de conclusão: licitações públicas e a figura do "carona", o ente público que aproveita a licitação feita por outro.',
        },
      ],
    },
    {
      title: "Bacharelado em Engenharia Mecânica",
      org: "Universidade Santa Cecília",
      period: "1988 a 1992",
      track: "tecnologia",
      for: tech,
      points: [],
    },
  ] satisfies Item[],

  courses: [
    { text: "Oracle Cloud Infrastructure Foundations Associate, certificação Oracle, 2021", for: tech },
    { text: "Direito Constitucional, Legale, 2021", for: law },
    { text: "Business Intelligence, FMU, 2015", for: tech },
    { text: "Conciliação e Mediação, Escola Paulista da Magistratura, 2009", for: law },
  ] satisfies Entry[],

  skills: [
    {
      title: "Direito",
      track: "direito",
      for: law,
      items: [
        {
          text: "Processo eletrônico: PJe, e-SAJ e Projudi, nos tribunais estaduais e federais, no STF e no STJ",
          for: law,
        },
        { text: "Contratos, minutas e pareceres", for: law },
        { text: "Conciliação, mediação e resolução amigável de conflitos", for: law },
        { text: "Privacidade e proteção de dados, conformidade e governança", for: law },
        { text: "Legal design e ciência de dados aplicada ao direito", for: law },
      ],
    },
    {
      title: "Gestão",
      track: "direito",
      for: both,
      items: [
        { text: "Gerência de projetos ágeis (Scrum), de riscos e de equipes", for: both },
        { text: "Gestão de contas, de terceiros e de equipes multidisciplinares", for: both },
        { text: "Gestão de crise com diretorias, órgãos reguladores e jurídicos", for: both },
        { text: "Apresentações, treinamentos e falar em público", for: both },
      ],
    },
    {
      title: "tecnologia",
      track: "tecnologia",
      for: tech,
      items: [
        { text: "Inteligência artificial: agentes, RAG, MCP e evals", for: tech },
        { text: "TypeScript, JavaScript, Node, Express, NestJS, Next.js, React e React Native", for: tech },
        { text: "Oracle (DBA), SQL Server, PostgreSQL, MongoDB, Redis e Prisma", for: tech },
        { text: "Nuvem: Oracle Cloud, Vercel, Heroku, Firebase e DigitalOcean", for: tech },
        { text: "CRM: Salesforce, SAP CRM, Microsoft e Plusoft", for: tech },
        { text: "Data warehouse e business intelligence: Cognos e Microsoft", for: tech },
        { text: "Git, GitHub, Jest e Scrum", for: tech },
      ],
    },
  ] satisfies Group[],

  languages: [
    { text: "Português, nativo", for: both },
    { text: "Inglês", for: both },
    { text: "Espanhol", for: both },
  ] satisfies Entry[],

  clients: [
    "Alcon",
    "Alexion",
    "Arisco",
    "Asta Médica",
    "Banco Mercantil Finasa",
    "Batávia",
    "Bausch & Lomb",
    "Bayer",
    "Boehringer",
    "BrasilPrev",
    "Bristol-Myers",
    "Byk-Altana",
    "Copersucar",
    "Davene",
    "EAN Brasil",
    "Elma Chips",
    "Faber-Castell",
    "Hilton Hotéis",
    "Icatu Hartford",
    "Janssen-Cilag",
    "K+F Distribuidora",
    "Kibon",
    "Kraft",
    "Lilly",
    "Mallory",
    "Melhoramentos",
    "Merck Sharp & Dohme",
    "Nestlé",
    "Pepsico",
    "Philip Morris",
    "Sanofi",
    "Sara Lee Cafés",
    "Schering",
    "Unilever Bestfoods",
    "Wyeth",
  ],
};

const headings = {
  geral: { kicker: "Currículo", headline: "Advogado e desenvolvedor" },
  direito: { kicker: "Currículo · Direito", headline: "Advogado" },
  tecnologia: { kicker: "Currículo · Tecnologia", headline: "Desenvolvedor e arquiteto de soluções" },
} satisfies Record<CvVariant, { kicker: string; headline: string }>;

const summaries: Record<CvVariant, Text> = {
  geral: pending("Resumo em três ou quatro linhas, na primeira pessoa, unindo o direito e a tecnologia."),
  direito: pending("Resumo da trajetória no direito, na primeira pessoa, sem áreas de atuação."),
  tecnologia: pending("Resumo da trajetória na tecnologia, na primeira pessoa."),
};

const links: Record<CvVariant, string[]> = {
  geral: [domains.adv, domains.dev, author.github],
  direito: [domains.adv],
  tecnologia: [domains.dev, author.github],
};

export const cvLabels = {
  name: "Rodney Rinaldi",
  location: "São Paulo, SP",
  photoAlt: "Rodney Rinaldi",
  printLabel: "Imprimir ou salvar em PDF",
  printShort: "PDF",
  updatedLabel: "Atualizado em",
  draftNote: "Modelo em preparação: os campos tracejados ainda serão preenchidos.",
  summary: "Resumo",
  experience: "Experiência",
  projects: "Projetos relevantes",
  education: "Formação",
  courses: "Cursos e certificações",
  skills: "Competências",
  languages: "Idiomas",
  clients: "Empresas atendidas",
  links: "Endereços",
  epigraph: "Devemos valorizar o homem mais pelas perguntas que pelas respostas.",
  epigraphAuthor: "Voltaire",
};

export type CvEntry = { title: string; org: string; period: string; track: Track; points: string[] };

export type CvView = {
  variant: CvVariant;
  kicker: string;
  headline: string;
  summary: Text;
  experience: CvEntry[];
  projects: CvEntry[];
  education: CvEntry[];
  courses: Text[];
  skills: { title: string; track: Track; items: Text[] }[];
  languages: Text[];
  clients: string[];
  links: string[];
};

const serves = (f: For, variant: CvVariant) => variant === "geral" || f.includes(variant);

function items(list: Item[], variant: CvVariant): CvEntry[] {
  return list
    .filter((i) => serves(i.for, variant))
    .map(({ title, org, period, track, points }) => ({
      title,
      org,
      period,
      track,
      points: points.filter((p) => !p.for || serves(p.for, variant)).map((p) => p.text),
    }));
}

const entries = (list: Entry[], variant: CvVariant) =>
  list.filter((e) => serves(e.for, variant)).map((e) => e.text);

/** What one version of the résumé shows: every item that serves it, in the original order. */
export function cvView(variant: CvVariant): CvView {
  return {
    variant,
    ...headings[variant],
    summary: summaries[variant],
    experience: items(data.experience, variant),
    projects: items(data.projects, variant),
    education: items(data.education, variant),
    courses: entries(data.courses, variant),
    skills: data.skills
      .filter((g) => serves(g.for, variant))
      .map((g) => ({ title: g.title, track: g.track, items: entries(g.items, variant) })),
    languages: entries(data.languages, variant),
    // the companies served in technology projects: in the general and the technology versions
    clients: variant === "direito" ? [] : data.clients,
    links: links[variant],
  };
}
