import { CvPage } from "@/components/landing/CvPage";
import { landing, landingMetadata } from "@/lib/landings";

export const metadata = landingMetadata(landing("curriculo-tecnologia"));

// Landing page (docs/novidades.md): résumé, version "tecnologia" (D-024). Not linked from the home page.
export default function Page() {
  return <CvPage slug="curriculo-tecnologia" variant="tecnologia" />;
}
