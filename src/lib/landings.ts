// Standalone landing pages ("novidades"): loose addresses under the site, never linked from the home page.
// How to add one: docs/novidades.md.
import type { Metadata } from "next";

export type Landing = {
  /** The address: rodneyrinaldi.com.br/<slug>. Also the folder in src/app/(novidades)/. */
  slug: string;
  title: string;
  description: string;
  /** While false the page is a draft: out of the sitemap and hidden from search engines. */
  published: boolean;
  /** What the page is about, in one line: the README lists it. */
  about: string;
  /** Creation and last change, dd/mm/aaaa. Both also go in the README's "Landing pages" table. */
  created: string;
  updated: string;
};

export const landings: Landing[] = [
  {
    slug: "curriculo",
    title: "Currículo",
    description:
      "Currículo de Rodney Rinaldi, advogado e desenvolvedor: trajetória, formação e competências.",
    published: false,
    about: "Currículo consolidado: tudo do direito e da tecnologia",
    created: "11/12/2026",
    updated: "11/12/2026",
  },
  {
    slug: "curriculo-advogado",
    title: "Currículo · Advogado",
    description:
      "Currículo de Rodney Rinaldi, advogado, OAB/SP 417.198: experiência, formação e competências.",
    published: false,
    about: "Currículo de advogado: o direito e o que serve a ele, como a gestão de projetos",
    created: "11/12/2026",
    updated: "11/12/2026",
  },
  {
    slug: "curriculo-tecnologia",
    title: "Currículo · Tecnologia",
    description:
      "Currículo de Rodney Rinaldi, desenvolvedor e arquiteto de soluções: experiência, projetos e competências.",
    published: false,
    about: "Currículo de tecnologia: desenvolvimento, arquitetura, nuvem, dados e gestão de projetos",
    created: "11/12/2026",
    updated: "11/12/2026",
  },
];

export function landing(slug: string): Landing {
  const found = landings.find((l) => l.slug === slug);
  if (!found) throw new Error(`landing page "${slug}" is not registered in src/lib/landings.ts`);
  return found;
}

export function landingMetadata(l: Landing): Metadata {
  return {
    title: l.title,
    description: l.description,
    alternates: { canonical: `/${l.slug}` },
    robots: l.published ? undefined : { index: false, follow: false },
    openGraph: { title: l.title, description: l.description, url: `/${l.slug}` },
  };
}

/** A field the author still has to fill. The template shows the hint; a published page may not have any. */
export type Pending = { pending: string };

export const pending = (hint: string): Pending => ({ pending: hint });

export function isPending(value: unknown): value is Pending {
  return typeof value === "object" && value !== null && "pending" in value;
}

/** Every pending field inside a value, for the check that blocks publishing an unfinished page. */
export function pendingFields(value: unknown, out: string[] = []): string[] {
  if (isPending(value)) out.push(value.pending);
  else if (Array.isArray(value)) value.forEach((v) => pendingFields(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => pendingFields(v, out));
  return out;
}
