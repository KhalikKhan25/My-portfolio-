import React from "react";

function Internship() {
  return (
    <section className="internship-section min-h-screen px-4 py-20 sm:px-6 sm:py-24 text-white" id="internship">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="internship-bubble bubble-1"></span>
        <span className="internship-bubble bubble-2"></span>
        <span className="internship-bubble bubble-3"></span>
        <span className="internship-bubble bubble-4"></span>
        <span className="internship-bubble bubble-5"></span>
        <span className="internship-bubble bubble-6"></span>
      </div>
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300 mb-3">Growth Journey</p>
          <h2 className="text-4xl font-bold text-white">Training &amp; Experience</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Continuous learning across AI, data science, analytics, and Python development.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Education</p>
            <h3 className="mt-3 text-lg font-semibold text-white">B.Tech · Computer Science &amp; Data Science</h3>
            <p className="mt-2 text-sm text-slate-300">Buddha Institute of Technology · 2022–2026 · CGPA 8.27/10</p>
          </article>
          <article className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Publication &amp; Achievement</p>
            <h3 className="mt-3 text-lg font-semibold text-white">GeoPulse · ICSDS 2025</h3>
            <p className="mt-2 text-sm text-slate-300">GATE 2026 CSE qualified with a score of 464/1000.</p>
          </article>
        </div>

        <div className="space-y-6">
          <article className="relative internship-card p-6 bg-slate-900/80 border border-slate-700 rounded-3xl shadow-xl shadow-slate-950/40">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-white">Full-Stack Data Science with Agentic AI</h3>
                <p className="text-sm text-slate-400">Naresh IT · Hyderabad · Jul 2026 – Dec 2026</p>
              </div>
              <span className="text-sm font-semibold text-emerald-300">Training</span>
            </div>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Six-month offline training in Python, SQL, Power BI, statistics, machine learning,
              deep learning, NLP, LLMs, RAG, LangChain, LangGraph, AI agents, FastAPI, and deployment.
            </p>
          </article>

          <article className="relative internship-card p-6 bg-slate-900/80 border border-slate-700 rounded-3xl shadow-xl shadow-slate-950/40">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-white">Python Development</h3>
                <p className="text-sm text-slate-400">Infosys Springboard · Nov 2025 – Jan 2026</p>
              </div>
              <span className="text-sm font-semibold text-emerald-300">Virtual Internship</span>
            </div>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Hands-on work in object-oriented programming, data structures, API development,
              and backend fundamentals.
            </p>
          </article>

          <article className="relative internship-card p-6 bg-slate-900/80 border border-slate-700 rounded-3xl shadow-xl shadow-slate-950/40">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-white">Data Analytics</h3>
                <p className="text-sm text-slate-400">IBM SkillsBuild / CSRBOX &amp; SmartBridge · Jul–Aug 2025</p>
              </div>
              <span className="text-sm font-semibold text-emerald-300">Virtual Internship</span>
            </div>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Practiced data cleaning, EDA, statistical analysis, and visualization to extract
              insights from datasets.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Internship;
