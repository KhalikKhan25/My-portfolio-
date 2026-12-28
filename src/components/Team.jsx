const teamMembers = [
  {
    name: "Khalik Khan",
    designation: "AI & Data Science Engineer",
    overview:
      "Specializes in developing intelligent, data-driven solutions using Machine Learning, Deep Learning, Generative AI, and Agentic AI. Has practical project experience in RAG-based applications, AI-powered systems, predictive modeling, and Python-based development.",
    expertise: [
      "Data Science",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Agentic AI",
      "RAG Applications",
      "Python Development",
      "FastAPI",
    ],
    initials: "KK",
  },
  {
    name: "MD. Danish",
    designation: "Data Analytics & Backend Engineer",
    overview:
      "Focuses on transforming complex datasets into actionable business insights and developing reliable backend systems. Works across data analytics, data engineering, database management, and backend application development.",
    expertise: [
      "Data Analytics",
      "Data Engineering",
      "Data Processing",
      "Database Management",
      "Backend Development",
      "API Development",
      "Python",
      "Power BI",
      "Excel",
      "Tableau",
    ],
    experienceHighlight: "1+ Year of Data Analytics Experience.",
    initials: "MD",
  },
  {
    name: "Hritik Singh",
    designation: "Agentic AI & Generative AI Engineer",
    overview:
      "Works on Agentic AI and Generative AI applications, focusing on intelligent automation and AI-powered solutions. Also brings 3+ years of experience in Java development and software engineering.",
    expertise: [
      "Agentic AI",
      "Generative AI",
      "AI Application Development",
      "Java Development",
      "Software Development",
    ],
    experienceHighlights: [
      "3+ Years of Java Development Experience.",
      "1.5+ Years of Generative AI & Agentic AI Experience.",
    ],
    initials: "HS",
  },
  {
    name: "Vishwas",
    designation: "Java & UI Developer",
    overview:
      "Focuses on Java application development and user interface development, contributing to functional, structured, and user-friendly digital applications. Brings 3+ years of experience in Java and UI development.",
    expertise: [
      "Java Development",
      "UI Development",
      "Interface Implementation",
      "Frontend Development",
    ],
    experienceHighlight: "3+ Years of Java & UI Development Experience.",
    initials: "V",
  },
  {
    name: "Preeti Yadav",
    designation: "AI & Python Developer",
    overview:
      "Focuses on AI application development and Python-based solutions. Also contributes to client communication, requirement understanding, and project coordination to ensure smooth collaboration.",
    expertise: [
      "AI Development",
      "Python Development",
      "Python Applications",
      "Client Management",
      "Requirement Analysis",
      "Project Coordination",
    ],
    initials: "PY",
  },
];

function Team() {
  return (
    <section id="team" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.32em] text-cyan-300">Our Team</p>
          <h2 className="text-4xl font-black text-white sm:text-5xl">Meet Our Expert Team</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            A multidisciplinary team of developers, AI engineers, and data professionals working
            together to build intelligent digital solutions.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl space-y-6">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="group rounded-[1.75rem] border border-slate-700 bg-slate-900/90 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-blue-400/70 hover:bg-slate-900 sm:p-8"
            >
              <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-8">
                <div
                  aria-label={`${member.name} profile image placeholder`}
                  className="flex h-24 w-24 items-center justify-center rounded-full border border-slate-600 bg-slate-800 text-2xl font-bold text-sky-300 transition group-hover:border-blue-400/70"
                >
                  {member.initials}
                </div>

                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-white">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-sky-300">{member.designation}</p>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">{member.overview}</p>

                  {member.experienceHighlight && (
                    <p className="mt-4 inline-flex rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-2 text-sm font-medium text-sky-200">
                      {member.experienceHighlight}
                    </p>
                  )}
                  {member.experienceHighlights?.map((highlight) => (
                    <p
                      key={highlight}
                      className="mt-4 inline-flex rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-2 text-sm font-medium text-sky-200"
                    >
                      {highlight}
                    </p>
                  ))}

                  <div className="mt-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Areas of expertise
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
