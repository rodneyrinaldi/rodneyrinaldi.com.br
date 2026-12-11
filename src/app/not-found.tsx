import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Eyebrow } from "@/components/ui/Eyebrow";

// The 404 sits outside the route groups, so it brings the site's header and footer itself.
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <div className="wrap" style={{ paddingTop: "calc(var(--header) + 96px)", paddingBottom: 120 }}>
          <Eyebrow variant="dev">404</Eyebrow>
          <h1 className="h2">
            Esta página <span className="law">não existe.</span>
          </h1>
          <p className="lead">
            <Link href="/">Voltar para o início</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
