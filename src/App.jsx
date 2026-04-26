import { useState } from "react";
import { FiDownload, FiMoon, FiSun } from "react-icons/fi";

import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Education from "./components/Education";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="resume-shell min-h-screen px-4 py-8 sm:py-10 flex justify-center">
        <div className="relative w-full max-w-3xl">
          <button
            onClick={() => window.print()}
            className="fixed bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/40"
          >
            <FiDownload />
            Download PDF
          </button>

          <button
            onClick={() => setDark(!dark)}
            className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/60 bg-white/80 text-slate-700 shadow-md backdrop-blur transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle dark mode"
          >
            {dark ? (
              <FiSun className="text-amber-300 text-lg" />
            ) : (
              <FiMoon className="text-slate-600 text-lg" />
            )}
          </button>

          <div className="resume-card space-y-6 rounded-3xl border border-white/70 bg-white/90 p-6 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 dark:shadow-black/30 sm:p-8">
            <Header />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Education />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
