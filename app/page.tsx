import { Hero } from "./components/hero";
import { Background, ScrollProgress } from "./components/motion";
import { Navbar } from "./components/navbar";
import {
  About,
  Contact,
  Credentials,
  Exhibition,
  Experience,
  Footer,
  Projects,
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
        <About />
        <Experience />
        <Projects />
        <Exhibition />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
