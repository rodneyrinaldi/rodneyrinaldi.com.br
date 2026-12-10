import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Reveal } from "@/components/layout/Reveal";
import { personJsonLd } from "@/lib/seo";
import { author, site, SITE_URL } from "@/lib/site";
import { code, sans, serif, textSerif } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.title, template: `%s · ${author.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: author.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

// Marks that JavaScript runs, before the first paint, so motion-only states never hide text without it.
const jsFlag = `document.documentElement.classList.replace("no-js","js")`;

export default function RootLayout({ children }: { children: ReactNode }) {
  const fonts = [sans.variable, code.variable, serif.variable, textSerif.variable].join(" ");
  return (
    <html lang="pt-BR" className={`no-js ${fonts}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
