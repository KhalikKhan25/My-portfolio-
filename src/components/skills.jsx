import React from "react";

function Skills() {
  const skills = [
    {
      title: "Generative AI",
      description: "LLM applications, agents, retrieval, and structured AI workflows.",
      items: ["LangChain", "LangGraph", "RAG", "Embeddings", "Prompt Engineering", "Tool Calling"],
    },
    {
      title: "Machine Learning",
      description: "Building, evaluating, and improving predictive and deep learning systems.",
      items: ["Scikit-learn", "TensorFlow", "PyTorch", "XGBoost", "CNN", "LSTM", "Feature Engineering"],
    },
    {
      title: "Data & Analytics",
      description: "Turning raw datasets into analysis, features, dashboards, and decisions.",
      items: ["Python", "Pandas", "NumPy", "SQL", "Power BI", "Statistics", "EDA"],
    },
    {
      title: "Backend & APIs",
      description: "Creating reliable services for AI and data-powered applications.",
      items: ["FastAPI", "Flask", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      title: "LLM Ecosystem",
      description: "Working with leading model APIs and vector search technologies.",
      items: ["OpenAI API", "Gemini", "Claude", "Groq", "FAISS", "ChromaDB", "Qdrant"],
    },
    {
      title: "Deployment & Tools",
      description: "Shipping and maintaining projects with modern development workflows.",
      items: ["Git", "GitHub", "Docker", "GitHub Actions", "Vercel", "Render", "Postman"],
    },
  ];

  return (
    <section id="skills" className="skills-section min-h-screen px-4 py-20 sm:px-6 sm:py-24 text-white">
      <div className="skills-decorations pointer-events-none">
        <div className="skills-glow skills-glow-1"></div>
        <div className="skills-glow skills-glow-2"></div>
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300 mb-3">Expertise</p>
          <h2 className="text-4xl font-bold text-white">Skills & Technologies</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Practical skills and tools I use to deliver intelligent systems, scalable applications, and powerful analytics.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group rounded-[28px] border border-slate-700 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/40 transition duration-300 hover:-translate-y-1 hover:border-cyan-400"
            >
              <h3 className="text-xl font-semibold text-cyan-300 mb-3">{skill.title}</h3>
              <p className="text-slate-300 mb-5">{skill.description}</p>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, itemIndex) => (
                  <span
                    key={itemIndex}
                    className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
