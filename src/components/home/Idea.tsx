import { Eyebrow } from "@/components/ui/Eyebrow";
import { idea } from "@/lib/content/home";
import { Flow } from "./Flow";

export function Idea() {
  return (
    <section id="ideia" data-nav="ideia" className="section" style={{ paddingBottom: 30 }}>
      <div className="wrap">
        <Eyebrow reveal>{idea.eyebrow}</Eyebrow>
        <h2 className="h2 rv">
          {idea.title[0]} <span className="law">{idea.title[1]}</span>
        </h2>
        <p className="lead rv">{idea.lead}</p>
        <Flow />
      </div>
    </section>
  );
}
