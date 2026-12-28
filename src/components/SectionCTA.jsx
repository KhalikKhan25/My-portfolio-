import { FaArrowRight } from "react-icons/fa";

function SectionCTA({ eyebrow, title, description }) {
  return (
    <aside className="px-4 py-5 sm:px-6 lg:px-8" aria-label="Project inquiry">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-3xl border border-blue-400/25 bg-blue-500/[0.07] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">{eyebrow}</p>
          <h2 className="mt-2 text-2xl font-bold text-white">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
        </div>
        <a
          href="#contact"
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-400 sm:self-center"
        >
          Discuss Your Project
          <FaArrowRight aria-hidden="true" className="text-xs" />
        </a>
      </div>
    </aside>
  );
}

export default SectionCTA;
