import { useState } from "react";
import { FaPlus } from "react-icons/fa";

const questions = [
  {
    question: "What services does your team provide?",
    answer:
      "We work across AI and Machine Learning, Generative AI, Agentic AI, RAG applications, Data Science, Analytics, Data Engineering, and software development.",
  },
  {
    question: "Can you develop custom AI applications?",
    answer:
      "Yes. We can discuss an AI application shaped around your use case, available data, and technical requirements before defining a suitable scope.",
  },
  {
    question: "Do you work on Generative AI and Agentic AI projects?",
    answer:
      "Yes. Our team has experience with Generative AI and Agentic AI applications. We’ll review your workflow and clarify feasibility and scope together.",
  },
  {
    question: "Can you build RAG-based chatbots?",
    answer:
      "We can develop RAG-based applications that use a provided knowledge source to support context-aware search and question answering.",
  },
  {
    question: "Do you provide data analytics and dashboard development?",
    answer:
      "Yes. We can help with data preparation, analysis, visualization, and dashboards using tools such as Power BI, Excel, and Tableau where appropriate.",
  },
  {
    question: "Can you develop complete backend applications?",
    answer:
      "We can discuss backend application development, APIs, and database integration based on the project’s requirements and the team’s suitable skill set.",
  },
  {
    question: "Do you accept small projects and startup requirements?",
    answer:
      "We’re open to discussing projects of different sizes. The scope, complexity, and delivery expectations help us determine a suitable engagement.",
  },
  {
    question: "How does the project development process work?",
    answer:
      "We begin with discovery, then plan the scope and architecture, build and test the solution, and deliver it with relevant handover information.",
  },
  {
    question: "How can I discuss my project requirements?",
    answer:
      "Use the inquiry form below. It opens a prefilled email draft so you can review and send your project details directly to our existing contact email.",
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer:
      "Availability and support scope can be discussed depending on the project, its requirements, and the agreed delivery arrangement.",
  },
];

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(0);

  return (
    <section id="faq" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">FAQ</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Common questions, clear answers.
          </h2>
        </div>

        <div className="mt-9 divide-y divide-slate-700/80 rounded-2xl border border-slate-700/80 bg-slate-900/70 px-5 sm:px-7">
          {questions.map((item, index) => {
            const isOpen = openQuestion === index;
            const panelId = `faq-answer-${index}`;

            return (
              <article key={item.question} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenQuestion(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold text-white sm:text-base"
                  >
                    {item.question}
                    <FaPlus
                      aria-hidden="true"
                      className={`shrink-0 text-xs text-sky-300 transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="pb-5 pr-8 text-sm leading-relaxed text-slate-300">
                    {item.answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
