import { Case } from "@/components/home/Case";
import { Contact } from "@/components/home/Contact";
import { Crafts } from "@/components/home/Crafts";
import { Dictionary } from "@/components/home/Dictionary";
import { ForLaw } from "@/components/home/ForLaw";
import { Hero } from "@/components/home/Hero";
import { Idea } from "@/components/home/Idea";
import { Practice } from "@/components/home/Practice";
import { Profile } from "@/components/home/Profile";
import { Projects } from "@/components/home/Projects";

// The order of the folds is decision D-006, with the profile added by D-018 (docs/decisoes.md).
export default function Home() {
  return (
    <>
      <Hero />
      <Idea />
      <Practice />
      <Dictionary />
      <Crafts />
      <ForLaw />
      <Projects />
      <Case />
      <Profile />
      <Contact />
    </>
  );
}
