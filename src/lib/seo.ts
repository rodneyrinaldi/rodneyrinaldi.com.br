// Structured data (JSON-LD) for search engines. No OAB-forbidden claims: no "especialista", no results.
import { author, domains, site, SITE_URL } from "./site";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: site.name,
        inLanguage: "pt-BR",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: author.name,
        url: SITE_URL,
        jobTitle: author.role,
        knowsAbout: ["Direito", "Constituição Federal", "Inteligência artificial", "Agentes de IA", "RAG"],
        identifier: { "@type": "PropertyValue", propertyID: "OAB/SP", value: "417.198" },
        sameAs: [domains.adv, domains.dev, author.github, ...(author.linkedin ? [author.linkedin] : [])],
      },
    ],
  };
}
