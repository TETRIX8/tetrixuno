import { useEffect, useState } from "react";
import { profile } from "../data/resume";

const links = [
  { href: "#about", label: "обзор" },
  { href: "#stats", label: "статистика" },
  { href: "#skills", label: "навыки" },
  { href: "#projects", label: "проекты" },
  { href: "#contact", label: "контакт" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-void/85 backdrop-blur-md border-b border-line py-3"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="grid place-items-center w-9 h-9 border border-acid/50 font-mono text-acid text-sm font-bold group-hover:bg-acid group-hover:text-void transition-colors duration-300">
            AK
          </span>
          <span className="hidden sm:block font-mono text-xs text-muted tracking-widest uppercase">
            {profile.profileName}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="link-under font-mono text-[13px] text-muted hover:text-mist transition-colors"
            >
              <span className="text-acid/60 mr-1">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 border border-line2 px-4 py-2 font-mono text-xs text-ice hover:border-acid hover:text-acid transition-colors duration-300"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          {profile.handle}
        </a>
      </div>
    </header>
  );
}
