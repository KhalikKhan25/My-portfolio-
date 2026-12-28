const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "Understand your problem, goals, expectations, and requirements.",
  },
  {
    step: "02",
    title: "Planning",
    description: "Define project scope, deliverables, technologies, and estimated timeline.",
  },
  {
    step: "03",
    title: "Design & Architecture",
    description: "Plan the application structure, user experience, and technical architecture.",
  },
  {
    step: "04",
    title: "Development",
    description: "Build with suitable AI, data, backend, and frontend technologies.",
  },
  {
    step: "05",
    title: "Testing",
    description: "Validate functionality, fix bugs, and optimize performance.",
  },
  {
    step: "06",
    title: "Delivery",
    description: "Deploy or hand over the solution with relevant documentation.",
  },
];

function Process() {
  return (
    <section id="process" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
            Our Process
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How We Turn Your Ideas Into Solutions
          </h2>
        </div>

        <ol className="relative mt-10 space-y-6 before:absolute before:bottom-5 before:left-[19px] before:top-5 before:w-px before:bg-slate-700/80 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-8 md:space-y-0 md:before:hidden xl:grid-cols-6 xl:gap-4 xl:before:block xl:before:bottom-auto xl:before:left-5 xl:before:right-5 xl:before:top-5 xl:before:h-px xl:before:w-auto">
          {processSteps.map((item) => (
            <li
              key={item.step}
              className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 rounded-2xl border border-slate-700/80 bg-slate-900/75 p-5 transition-colors hover:border-blue-400/40 md:grid-cols-1 md:p-6 xl:border-transparent xl:bg-transparent xl:px-2 xl:pt-0 xl:hover:border-transparent xl:hover:bg-transparent"
            >
              <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/40 bg-slate-950 text-xs font-bold text-sky-300 md:h-11 md:w-11">
                {item.step}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Process;
