import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingTop: "calc(var(--header) + 96px)", paddingBottom: 120 }}>
      <Eyebrow variant="dev">404</Eyebrow>
      <h1 className="h2">
        Esta página <span className="law">não existe.</span>
      </h1>
      <p className="lead">
        <Link href="/">Voltar para o início</Link>
      </p>
    </div>
  );
}
