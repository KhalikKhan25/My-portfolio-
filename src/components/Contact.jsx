import { useState } from "react";
import {
  FaCalendarAlt,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { siteConfig } from "../data/siteConfig";

const projectTypes = [
  "Machine Learning",
  "Data Science",
  "Generative AI",
  "Agentic AI",
  "RAG-Based Application",
  "AI Chatbot",
  "Data Analytics",
  "Data Engineering",
  "Backend Development",
  "Python Development",
  "Java Development",
  "UI Development",
  "Other",
];

const budgets = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Let's Discuss",
];

const timelines = ["Within 1 Week", "2–4 Weeks", "1–2 Months", "Flexible"];

const fieldClass =
  "mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20";

function Contact({ selectedService, setSelectedService }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setFormMessage("");

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setFormError("Please complete the required fields with valid information.");
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const inquiry = {
      fullName: data.get("fullName"),
      email: data.get("email"),
      companyName: data.get("companyName"),
      projectType: data.get("projectType"),
      budget: data.get("budget"),
      timeline: data.get("timeline"),
      description: data.get("description"),
      website: data.get("website"),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setFormError("The email service is unavailable. Please try again or email us directly.");
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        setFormError(
          result.error || "We couldn’t send your inquiry. Please try again or email us directly.",
        );
        return;
      }

      if (result.message !== "Your inquiry was sent successfully.") {
        setFormError("We couldn’t confirm delivery. Please try again or email us directly.");
        return;
      }

      setFormMessage(
        "Your inquiry was sent successfully. I’ll review your details and respond using the email address you provided.",
      );
      form.reset();
      setSelectedService("");
    } catch (error) {
      console.error("Project inquiry submission failed.", error);
      setFormError("We couldn’t connect to the email service. Please try again or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    ...siteConfig.profiles.map((profile) => ({
      ...profile,
      icon: profile.label === "LinkedIn" ? <FaLinkedin aria-hidden="true" /> : <FaGithub aria-hidden="true" />,
    })),
  ];

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
            Get in Touch
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s Build Something Intelligent
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Interested in AI engineering, data science, or a GenAI opportunity?
            I’d be happy to discuss how I can contribute.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.6fr)]">
          <form
            onSubmit={handleSubmit}
            onInvalid={() => {
              setFormMessage("");
              setFormError("Please complete the required fields with valid information.");
            }}
            onChange={() => {
              setFormMessage("");
              setFormError("");
            }}
            className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-5 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
              >
                <label>
                  Leave this field empty
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label className="text-sm font-medium text-slate-200">
                Full Name <span className="text-sky-300">*</span>
                <input
                  className={fieldClass}
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  maxLength={120}
                  required
                />
              </label>

              <label className="text-sm font-medium text-slate-200">
                Email Address <span className="text-sky-300">*</span>
                <input
                  className={fieldClass}
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </label>

              <label className="text-sm font-medium text-slate-200">
                Company Name <span className="text-slate-500">(optional)</span>
                <input
                  className={fieldClass}
                  type="text"
                  name="companyName"
                  autoComplete="organization"
                  maxLength={160}
                />
              </label>

              <label className="text-sm font-medium text-slate-200">
                Project Type <span className="text-sky-300">*</span>
                <select
                  className={fieldClass}
                  name="projectType"
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select a project type
                  </option>
                  {projectTypes.map((projectType) => (
                    <option key={projectType} value={projectType}>
                      {projectType}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium text-slate-200">
                Estimated Budget <span className="text-slate-500">(optional)</span>
                <select className={fieldClass} name="budget" defaultValue="">
                  <option value="">Select a budget range</option>
                  {budgets.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium text-slate-200">
                Expected Timeline <span className="text-slate-500">(optional)</span>
                <select className={fieldClass} name="timeline" defaultValue="">
                  <option value="">Select a timeline</option>
                  {timelines.map((timeline) => (
                    <option key={timeline} value={timeline}>
                      {timeline}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium text-slate-200 sm:col-span-2">
                Project Description <span className="text-sky-300">*</span>
                <textarea
                  className={`${fieldClass} min-h-36 resize-y`}
                  name="description"
                  rows={5}
                  maxLength={5000}
                  required
                  placeholder="Share the problem, goals, and any requirements you already know."
                />
              </label>
            </div>

            {formError && (
              <div role="alert" className="mt-5 text-sm text-rose-300">
                <p>{formError}</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-2 inline-flex font-semibold underline underline-offset-4"
                >
                  Email us directly at {siteConfig.email}
                </a>
              </div>
            )}

            {formMessage && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-100"
              >
                {formMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-400 disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? "Sending inquiry…" : "Send Project Inquiry"}
            </button>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Your inquiry is emailed directly to Khalik. This form does not store submissions.
            </p>
          </form>

          <aside className="space-y-5">
            <div className="rounded-3xl border border-slate-700/80 bg-slate-900/70 p-6 sm:p-7">
              <h3 className="text-xl font-semibold text-white">Open to opportunities</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Available for AI/ML Engineer, GenAI Engineer, and Data Scientist roles.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-sky-200"
              >
                <FaEnvelope aria-hidden="true" />
                {siteConfig.email}
              </a>

              <a
                href="#contact"
                className="mt-6 flex items-center justify-center rounded-full bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-400"
              >
                Discuss Your Project
              </a>

              {siteConfig.whatsappUrl && (
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-slate-600 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-slate-500"
                >
                  <FaWhatsapp aria-hidden="true" />
                  Connect on WhatsApp
                </a>
              )}

              {siteConfig.meetingUrl && (
                <a
                  href={siteConfig.meetingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-slate-600 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-slate-500"
                >
                  <FaCalendarAlt aria-hidden="true" />
                  Schedule a Meeting
                </a>
              )}
            </div>

            <div className="rounded-3xl border border-slate-700/80 bg-slate-900/70 p-6">
              <h3 className="text-sm font-semibold text-white">Available profiles</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white"
                  >
                    {profile.icon}
                    {profile.label} · {profile.owner}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Contact;
