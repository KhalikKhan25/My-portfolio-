import { FaArrowRight, FaBrain, FaChartBar, FaLaptopCode } from "react-icons/fa";

const serviceGroups = [
  {
    name: "Artificial Intelligence",
    icon: <FaBrain aria-hidden="true" />,
    description: "Intelligent applications tailored to a defined problem and use case.",
    services: [
      {
        name: "Machine Learning Solutions",
        formValue: "Machine Learning",
        description: "Predictive and classification workflows built around your available data.",
        useCase: "Forecasting, classification, and recommendation support.",
        technologies: ["Python", "Machine Learning"],
      },
      {
        name: "Deep Learning Applications",
        formValue: "Machine Learning",
        description: "Deep learning approaches for problems suited to layered neural models.",
        useCase: "Pattern recognition and complex data analysis.",
        technologies: ["Python", "Deep Learning"],
      },
      {
        name: "Generative AI Applications",
        formValue: "Generative AI",
        description: "Applications that use generative AI to support focused product workflows.",
        useCase: "Content assistance and natural-language interfaces.",
        technologies: ["Generative AI", "OpenAI API"],
      },
      {
        name: "Agentic AI Systems",
        formValue: "Agentic AI",
        description: "AI workflows designed to reason through tasks and use configured tools.",
        useCase: "Task assistance and repeatable workflow automation.",
        technologies: ["Agentic AI", "Python"],
      },
      {
        name: "RAG-Based Applications",
        formValue: "RAG-Based Application",
        description: "Question-answering experiences grounded in a provided knowledge collection.",
        useCase: "Search and answers over internal documents.",
        technologies: ["RAG", "Python"],
      },
      {
        name: "AI Chatbots and Assistants",
        formValue: "AI Chatbot",
        description: "Conversational assistants scoped to a product, service, or knowledge source.",
        useCase: "Self-service information and guided user support.",
        technologies: ["Generative AI", "RAG"],
      },
    ],
  },
  {
    name: "Data Solutions",
    icon: <FaChartBar aria-hidden="true" />,
    description: "Turn raw data into clearer analysis, reporting, and decision support.",
    services: [
      {
        name: "Data Science",
        formValue: "Data Science",
        description: "Explore datasets, identify useful signals, and shape analysis around a question.",
        useCase: "Understand patterns and inform next steps.",
        technologies: ["Python", "Data Analysis"],
      },
      {
        name: "Data Analytics",
        formValue: "Data Analytics",
        description: "Clean, examine, and summarize business data into useful findings.",
        useCase: "Performance reviews and operational insight.",
        technologies: ["Python", "Excel", "Tableau"],
      },
      {
        name: "Business Intelligence",
        formValue: "Data Analytics",
        description: "Organize important metrics into reports and dashboards for regular review.",
        useCase: "KPI tracking and business reporting.",
        technologies: ["Power BI", "Excel", "Tableau"],
      },
      {
        name: "Data Visualization",
        formValue: "Data Analytics",
        description: "Present datasets with clear charts and dashboards suited to the audience.",
        useCase: "Make trends and comparisons easier to interpret.",
        technologies: ["Power BI", "Tableau"],
      },
      {
        name: "Data Engineering",
        formValue: "Data Engineering",
        description: "Organize data movement and preparation for reliable analysis.",
        useCase: "Prepare datasets for reporting and downstream applications.",
        technologies: ["Python", "Data Pipelines"],
      },
      {
        name: "ETL and Data Processing",
        formValue: "Data Engineering",
        description: "Transform and combine data into consistent, usable formats.",
        useCase: "Routine data imports, cleanup, and preparation.",
        technologies: ["Python", "Excel"],
      },
    ],
  },
  {
    name: "Software Development",
    icon: <FaLaptopCode aria-hidden="true" />,
    description: "Build dependable application features and integrations around your requirements.",
    services: [
      {
        name: "Python Development",
        formValue: "Python Development",
        description: "Develop Python applications, scripts, and workflow utilities.",
        useCase: "Automation, data handling, and custom application logic.",
        technologies: ["Python"],
      },
      {
        name: "Backend Development",
        formValue: "Backend Development",
        description: "Implement server-side application logic and connect it with data services.",
        useCase: "Application workflows and service integrations.",
        technologies: ["Python", "FastAPI"],
      },
      {
        name: "FastAPI and REST API Development",
        formValue: "Backend Development",
        description: "Create API endpoints to connect application interfaces and services.",
        useCase: "Backend integration for web and data applications.",
        technologies: ["FastAPI", "Python", "REST APIs"],
      },
      {
        name: "Java Development",
        formValue: "Java Development",
        description: "Develop Java application features and backend logic.",
        useCase: "Business application functionality and software components.",
        technologies: ["Java"],
      },
      {
        name: "UI Development",
        formValue: "UI Development",
        description: "Build clear interfaces with attention to structure and usability.",
        useCase: "Application screens and user-facing workflows.",
        technologies: ["UI Development", "Frontend Development"],
      },
      {
        name: "Database Integration",
        formValue: "Backend Development",
        description: "Connect application logic with a database selected for the project.",
        useCase: "Persist and retrieve application data.",
        technologies: ["Database Integration", "Backend Development"],
      },
    ],
  },
];

function Services({ onSelectService }) {
  return (
    <section id="services" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
            Services
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Practical expertise across AI, data, and software.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Choose a service to discuss. We’ll use your selection to prefill the project inquiry.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {serviceGroups.map((group) => (
            <section
              key={group.name}
              aria-labelledby={`service-group-${group.name.toLowerCase().replaceAll(" ", "-")}`}
              className="rounded-3xl border border-slate-700/80 bg-slate-900/65 p-5 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-lg text-sky-300">
                  {group.icon}
                </span>
                <div>
                  <h3
                    id={`service-group-${group.name.toLowerCase().replaceAll(" ", "-")}`}
                    className="text-xl font-semibold text-white"
                  >
                    {group.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{group.description}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 lg:grid-cols-2">
                {group.services.map((service) => (
                  <details
                    key={service.name}
                    className="group/service rounded-2xl border border-slate-700/80 bg-slate-950/60 p-4 open:border-blue-400/40"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-100 marker:hidden">
                      <span>{service.name}</span>
                      <span
                        aria-hidden="true"
                        className="text-lg font-normal text-sky-300 transition-transform group-open/service:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <div className="pt-4">
                      <p className="text-sm leading-relaxed text-slate-300">{service.description}</p>
                      <p className="mt-3 text-sm text-slate-400">
                        <span className="font-semibold text-slate-200">Use case:</span>{" "}
                        {service.useCase}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {service.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.formValue)}
                        className="mt-4 inline-flex items-center gap-2 rounded-full border border-blue-400/40 px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-blue-500/10"
                      >
                        Discuss this service
                        <FaArrowRight aria-hidden="true" className="text-[10px]" />
                      </button>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
