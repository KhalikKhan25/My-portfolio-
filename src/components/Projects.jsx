import { FaArrowRight, FaGithub, FaPlay } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "AI-Powered Voice Calling Agent",
    description:
      "Real-time two-way AI conversations with automated outbound calls, business knowledge management, transcripts, recordings, summaries, and call history.",
    tech: ["Python", "FastAPI", "PostgreSQL", "LLM", "Telephony APIs"],
    demo: "https://www.youtube.com/watch?v=edVzOp99Z24&t=24s",
    github: "https://github.com/KhalikKhan25/AI_VOICE_CALLING_AGENT",
  },
  {
    number: "02",
    title: "AI Quiz Generator",
    description:
      "Generates multiple-choice questions from topics, notes, text, and PDF documents using GPT-powered processing and structured JSON responses.",
    tech: ["Python", "OpenAI API", "FastAPI", "React.js", "PDF Processing"],
    demo: "https://youtu.be/Bwwr1CIGuiE",
    github: "https://github.com/KhalikKhan25/QuizGenerator",
  },
  {
    number: "03",
    title: "Soil Quality & Crop Recommendation",
    description:
      "Analyzes soil parameters and recommends suitable crops and fertilizers through an ML/DL workflow that achieved 96% model accuracy.",
    tech: ["Python", "scikit-learn", "TensorFlow", "CNN", "Flask", "Firebase"],
    demo: "https://www.youtube.com/watch?v=36qj2HnVPOs",
  },
];

function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">Selected Work</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Projects that solve real problems</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Applied AI and engineering projects spanning voice automation, content generation,
            retrieval, machine learning, and full-stack systems.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="group flex flex-col rounded-[1.75rem] border border-slate-700/80 bg-slate-900/75 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.25em] text-cyan-300">{project.number}</span>
                <span className="h-px w-16 bg-gradient-to-r from-cyan-400/60 to-transparent" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">{project.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span key={item} className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-300">{item}</span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
                  <FaPlay className="text-xs" /> Watch demo <FaArrowRight className="text-xs" />
                </a>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white">
                    <FaGithub /> Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
