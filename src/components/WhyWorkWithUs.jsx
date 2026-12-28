import {
  FaComments,
  FaCubes,
  FaHandshake,
  FaSlidersH,
  FaTools,
  FaUsers,
} from "react-icons/fa";

const reasons = [
  {
    title: "Diverse Technical Expertise",
    description: "Our team combines knowledge across AI, data, and software engineering.",
    icon: <FaCubes aria-hidden="true" />,
  },
  {
    title: "Customized Development",
    description: "We focus on solutions based on specific business requirements.",
    icon: <FaSlidersH aria-hidden="true" />,
  },
  {
    title: "Collaborative Approach",
    description: "Our team members work together according to project requirements.",
    icon: <FaUsers aria-hidden="true" />,
  },
  {
    title: "Practical Implementation",
    description: "We focus on building functional solutions rather than just theoretical concepts.",
    icon: <FaTools aria-hidden="true" />,
  },
  {
    title: "Transparent Communication",
    description: "We aim to maintain clear communication throughout the project.",
    icon: <FaComments aria-hidden="true" />,
  },
  {
    title: "Flexible Engagement",
    description: "We can discuss projects based on scope, complexity, and delivery requirements.",
    icon: <FaHandshake aria-hidden="true" />,
  },
];

function WhyWorkWithUs() {
  return (
    <section id="why-us" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
            Why Work With Us?
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A collaborative team, focused on practical delivery.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="rounded-2xl border border-slate-700/80 bg-slate-900/75 p-6 transition-colors hover:border-blue-400/40"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-sky-300">
                {reason.icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyWorkWithUs;
