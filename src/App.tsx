import "./index.css";
import Navbar from "./partials/Navbar";
import Hero from "./partials/Hero";
import Experience from "./partials/Experience";
import Projects from "./partials/Projects";
import Skills from "./partials/Skills";
import Contact from "./partials/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
