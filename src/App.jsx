import { useCallback, useState } from "react";
import Header from "./components/layout/Header.jsx";
import MobileDock from "./components/layout/MobileDock.jsx";
import Footer from "./components/layout/Footer.jsx";
import Hero from "./components/sections/Hero.jsx";
import StatsBand from "./components/sections/StatsBand.jsx";
import Work from "./components/sections/Work.jsx";
import About from "./components/sections/About.jsx";
import Journey from "./components/sections/Journey.jsx";
import Toolkit from "./components/sections/Toolkit.jsx";
import Agent from "./components/sections/Agent.jsx";
import Contact from "./components/sections/Contact.jsx";
import CaseStudySheet from "./components/work/CaseStudySheet.jsx";
import useActiveSection from "./hooks/useActiveSection.js";

const SECTION_IDS = ["home", "work", "about", "journey", "stack", "assistant", "contact"];

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [activeProject, setActiveProject] = useState(null);

  const openProject = useCallback((project) => setActiveProject(project), []);
  const closeProject = useCallback(() => setActiveProject(null), []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      <Header activeSection={activeSection} />

      <main id="main">
        <Hero />
        <StatsBand />
        <Work onOpenProject={openProject} />
        <About />
        <Journey />
        <Toolkit />
        <Agent />
        <Contact />
      </main>

      <Footer />
      <MobileDock activeSection={activeSection} />

      {activeProject && (
        <CaseStudySheet project={activeProject} onClose={closeProject} />
      )}
    </div>
  );
}
