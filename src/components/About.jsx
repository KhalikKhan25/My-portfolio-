import { FaGraduationCap, FaProjectDiagram, FaRocket } from "react-icons/fa";

const highlights = [
  {
    title: "GenAI Builder",
    description: "LLM applications, RAG pipelines, agents, embeddings, and structured outputs.",
    icon: <FaProjectDiagram aria-hidden="true" />,
  },
  {
    title: "Strong ML Foundation",
    description: "96% accuracy in an applied crop recommendation system with TensorFlow and scikit-learn.",
    icon: <FaRocket aria-hidden="true" />,
  },
  {
    title: "Engineering Mindset",
    description: "B.Tech (Data Science), 8.27 CGPA, GATE 2026 qualification, and continuous hands-on learning.",
    icon: <FaGraduationCap aria-hidden="true" />,
  },
];

function About() {
  return (
    <section id="about" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
            About Me
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From data and models to useful AI products
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            I am Khalik Khan, an aspiring AI/ML Engineer from Gorakhpur. I enjoy working across the
            full lifecycle of intelligent applications—from data preparation and model development
            to LLM integration, APIs, databases, and deployment.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {highlights.map((highlight) => (
            <article
              key={highlight.title}
              className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 transition-colors hover:border-blue-400/50"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-lg text-sky-300">
                {highlight.icon}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{highlight.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
