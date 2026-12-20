import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { VisitCounter } from "@/components/layout/VisitCounter";

/** The home page and its own pages: the full menu and the footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
      <VisitCounter />
    </>
  );
}
