import { useState } from "react";
import {
  FaBars,
  FaBriefcase,
  FaCode,
  FaDownload,
  FaHome,
  FaTimes,
  FaUser,
} from "react-icons/fa";
import resumeUrl from "../assets/Khalik_Khan_AI_ML_Engineer_28_December.pdf";

const navItems = [
  { id: "home", label: "Home", icon: <FaHome /> },
  { id: "about", label: "About", icon: <FaUser /> },
  { id: "skills", label: "Skills", icon: <FaCode /> },
  { id: "projects", label: "Projects", icon: <FaBriefcase /> },
];

function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3 text-left"
          aria-label="Khalik Khan, home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-500/10 text-sm font-bold text-cyan-200">
            KK
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-wide text-white">Khalik Khan</span>
            <span className="block text-[9px] uppercase tracking-[0.24em] text-slate-400">
              AI / ML Engineer
            </span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`rounded-full border px-3 py-2 text-xs font-medium transition-colors ${
                activeSection === item.id
                  ? "border-blue-400/50 bg-blue-500/10 text-sky-200"
                  : "border-transparent text-slate-300 hover:border-slate-700 hover:bg-slate-900 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={resumeUrl}
          download="Khalik_Khan_AI_ML_Engineer_Resume.pdf"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-400 sm:inline-flex"
        >
          <FaDownload aria-hidden="true" className="text-xs" />
          Download CV
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-lg text-white xl:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-800 bg-slate-950/95 xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                aria-current={activeSection === item.id ? "location" : undefined}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                  activeSection === item.id
                    ? "border-blue-400/50 bg-blue-500/10 text-sky-200"
                    : "border-transparent text-slate-200 hover:border-slate-700 hover:bg-slate-900"
                }`}
              >
                <span aria-hidden="true">{item.icon}</span>
                {item.label}
              </a>
            ))}
            <a
              href={resumeUrl}
              download="Khalik_Khan_AI_ML_Engineer_Resume.pdf"
              onClick={closeMenu}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-500 px-4 py-3 text-sm font-semibold text-white"
            >
              <FaDownload aria-hidden="true" />
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
