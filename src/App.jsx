import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/skills";
import Projects from "./components/Projects";
import Internship from "./components/Internship";
import Footer from "./components/Footer";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 antialiased">
      <Navbar activeSection={activeSection} />

      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 opacity-80"
        >
          <div className="absolute left-[-8rem] top-12 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute right-[-6rem] top-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        </div>

        <Hero />
        <About />
        <Skills />
        <Projects />
        <Internship />
      </main>

      <Footer />
    </div>
  );
}

export default App;
