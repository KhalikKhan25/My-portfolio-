import { FaArrowUp, FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "../data/siteConfig";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#internship" },
];

function Footer() {
  const socialIcons = {
    LinkedIn: <FaLinkedin aria-hidden="true" />,
    GitHub: <FaGithub aria-hidden="true" />,
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950/80 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          <div>
            <a href="#home" className="text-lg font-semibold text-white">
              {siteConfig.teamName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.teamDescription}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Quick navigation</h2>
            <ul className="mt-4 space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Core focus</h2>
            <ul className="mt-4 space-y-2">
              {["Generative AI", "Machine Learning", "Data Science", "Backend Development"].map((item) => (
                <li key={item}><span className="text-sm text-slate-400">{item}</span></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Contact &amp; profiles</h2>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 block break-all text-sm text-slate-400 transition-colors hover:text-sky-300"
            >
              {siteConfig.email}
            </a>
            <div className="mt-4 flex gap-3">
              {siteConfig.profiles.map((profile) => (
                <a
                  key={profile.label}
                  href={profile.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${profile.owner} on ${profile.label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
                >
                  {socialIcons[profile.label]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.teamName}. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 self-start text-slate-400 transition-colors hover:text-sky-300 sm:self-auto"
          >
            Back to top
            <FaArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
