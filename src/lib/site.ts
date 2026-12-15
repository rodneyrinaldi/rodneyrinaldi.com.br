// Single source for the author, addresses and navigation. Texts shown to visitors are in Portuguese.
import type { IconName } from "@/components/ui/icon-paths";

export const SITE_URL = "https://rodneyrinaldi.com.br";

export const author = {
  name: "Rodney Rinaldi",
  oab: "OAB/SP 417.198",
  role: "Advogado e desenvolvedor",
  github: "https://github.com/rodneyrinaldi",
  // Still to be provided by the author. While null, the channel is not shown.
  linkedin: null as string | null,
  email: null as string | null,
};

export const site = {
  name: "rodneyrinaldi.com.br",
  title: "Rodney Rinaldi · Direito e tecnologia",
  description:
    "Rodney Rinaldi, advogado e desenvolvedor. A lei explicada em linguagem simples, inteligência artificial para quem trabalha com o direito e o Responsável Social como a junção dos dois.",
  locale: "pt_BR",
};

export const domains = {
  adv: "https://rodneyrinaldi.adv.br",
  dev: "https://rodneyrinaldi.dev.br",
  social: "https://responsavel.social.br",
  game: "https://jogue.responsavel.social.br",
  herdei: "https://herdei.adv.br",
  patinhas: "https://patinhas.adv.br",
  enviar: "https://enviar.app.br",
  pesquisar: "https://pesquisar.app.br",
} as const;

/** Shows an address without the protocol, as visitors read it. */
export const bare = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Each fold of the home page belongs to one menu item. */
export type NavKey = "inicio" | "ideia" | "oficios" | "projetos" | "case" | "perfil" | "contato";

export type NavItem = { key: NavKey; href: string; label: string; short?: string; icon: IconName };

export const nav: NavItem[] = [
  { key: "inicio", href: "/#topo", label: "Início", icon: "home" },
  { key: "ideia", href: "/#ideia", label: "A ideia", icon: "merge" },
  { key: "oficios", href: "/#oficios", label: "Ofícios", icon: "briefcase" },
  { key: "projetos", href: "/#projetos", label: "Projetos", icon: "layers" },
  { key: "case", href: "/#case", label: "O case", short: "Case", icon: "heart" },
  { key: "perfil", href: "/#quem-sou", label: "Quem sou", short: "Perfil", icon: "user" },
  { key: "contato", href: "/#contato", label: "Contato", icon: "chat" },
];

export const footerAddresses = [
  domains.adv,
  domains.dev,
  domains.social,
  domains.game,
  domains.herdei,
  domains.patinhas,
  domains.enviar,
  domains.pesquisar,
];
