import { Hero } from "./components/hero";
import { Background, ScrollProgress } from "./components/motion";
import { Navbar } from "./components/navbar";
import {
  About,
  Contact,
  Credentials,
  Design,
  Exhibition,
  Experience,
  Footer,
  Projects,
  SkillBand,
  Skills,
  Stats,
} from "./components/sections";

// The page is just the sections stacked in order.
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Background />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <SkillBand />
        <About />
        <Experience />
        <Projects />
        <Exhibition />
        <Design />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
