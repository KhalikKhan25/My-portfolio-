import { FaArrowRight, FaGithub, FaLinkedin } from "react-icons/fa";
import resumeUrl from "../assets/Khalik_Khan_AI_ML_Engineer_28_December.pdf";

function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-24 px-4 pb-20 pt-32 text-white sm:px-6 sm:pb-24 sm:pt-40 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10">
          <p className="mb-5 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
            GATE 2026 CSE Qualified · Score 464
          </p>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            I build AI systems that turn ideas into <span className="text-cyan-300">real solutions.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            AI/ML Engineer specializing in Generative AI, RAG, agentic systems, machine learning,
            and backend development. I create practical applications powered by LLMs and data.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-400"
            >
              View my projects
              <FaArrowRight aria-hidden="true" className="text-xs" />
            </a>
            <a
              href={resumeUrl}
              download="Khalik_Khan_AI_ML_Engineer_Resume.pdf"
              className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800"
            >
              Download resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-slate-300">
            <a href="https://github.com/KhalikKhan25" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-white">
              <FaGithub /> GitHub
            </a>
            <a href="https://in.linkedin.com/in/khalik-khan-b54a89315" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-white">
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-[2rem] border border-slate-700/80 bg-slate-900/70 p-8 sm:min-h-[27rem]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_62%)]"
          />
          <div className="relative h-[28rem] w-full max-w-md overflow-hidden rounded-[2rem] border border-slate-600/70 bg-slate-950/70">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.16),transparent_38%),linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:auto,32px_32px,32px_32px]" />
            <div className="absolute -inset-4 rounded-[2.25rem] border border-cyan-400/20" />
            <svg
              viewBox="0 0 420 420"
              role="img"
              aria-label="Technical artificial intelligence and neural network illustration"
              className="relative h-full w-full"
            >
              <defs>
                <radialGradient id="coreGlow">
                  <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                </radialGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <circle cx="210" cy="210" r="118" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="7 9" />
              <circle cx="210" cy="210" r="82" fill="none" stroke="#22d3ee" strokeOpacity="0.28" strokeWidth="1" />
              <circle cx="210" cy="210" r="58" fill="url(#coreGlow)" />

              {[
                [210, 210, 210, 80],
                [210, 210, 84, 130],
                [210, 210, 336, 130],
                [210, 210, 84, 290],
                [210, 210, 336, 290],
                [210, 210, 210, 340],
              ].map(([x1, y1, x2, y2], index) => (
                <line
                  key={index}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#22d3ee"
                  strokeOpacity="0.55"
                  strokeWidth="2"
                />
              ))}

              {[
                [210, 80],
                [84, 130],
                [336, 130],
                [84, 290],
                [336, 290],
                [210, 340],
                [210, 210],
              ].map(([cx, cy], index) => (
                <g key={index} filter="url(#glow)">
                  <circle cx={cx} cy={cy} r={index === 6 ? 20 : 12} fill="#0f172a" stroke={index === 6 ? "#67e8f9" : "#38bdf8"} strokeWidth="3" />
                  {index === 6 && <circle cx={cx} cy={cy} r="5" fill="#67e8f9" />}
                </g>
              ))}

              <text x="210" y="216" textAnchor="middle" fill="#dbeafe" fontSize="17" fontWeight="700">AI</text>
            </svg>
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-slate-600/70 bg-slate-950/90 px-4 py-3 backdrop-blur">
              <p className="text-sm font-semibold text-white">Open to AI / ML opportunities</p>
              <p className="mt-1 text-xs text-slate-400">GenAI · Data Science · Machine Learning</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
