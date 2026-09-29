import { skills } from "../data/resume";

const icons: Record<string, React.ReactNode> = {
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7" aria-hidden="true">
      <path d="M8 6 3 12l5 6M16 6l5 6-5 6M13 4l-2 16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  server: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7" aria-hidden="true">
      <rect x="3" y="4" width="18" height="7" rx="1" />
      <rect x="3" y="13" width="18" height="7" rx="1" />
      <path d="M7 7.5h.01M7 16.5h.01M11 7.5h2M11 16.5h2" strokeLinecap="round" />
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7" aria-hidden="true">
      <path d="M8 4C5.5 4 5 5.5 5 7v2c0 1.5-1 2.5-2.5 3C4 12.5 5 13.5 5 15v2c0 1.5.5 3 3 3M16 4c2.5 0 3 1.5 3 3v2c0 1.5 1 2.5 2.5 3C19 12.5 18 13.5 18 15v2c0 1.5-.5 3-3 3" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  ),
  ui: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M3 9h18M9 9v11M13 13h4M13 16.5h4" strokeLinecap="round" />
    </svg>
  ),
  parse: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7" aria-hidden="true">
      <path d="M4 5h16l-6 8v6l-4 2v-8L4 5Z" strokeLinejoin="round" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7" aria-hidden="true">
      <path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" strokeLinejoin="round" />
    </svg>
  ),
  db: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7" aria-hidden="true">
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </svg>
  ),
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="rv font-mono text-xs text-acid tracking-[0.3em] uppercase mb-4">
              03 // стек
            </div>
            <h2 className="rv font-display text-4xl sm:text-5xl font-extrabold leading-tight" style={{ "--rv-delay": "80ms" } as React.CSSProperties}>
              <span className="line-mask"><span>Направления</span></span>
              <span className="line-mask"><span>и <span className="text-acid">компетенции</span></span></span>
            </h2>
          </div>
          <p className="rv max-w-sm text-sm text-muted leading-relaxed" style={{ "--rv-delay": "160ms" } as React.CSSProperties}>
            Каждое направление подтверждено конкретными репозиториями в публичном GitHub-портфолио.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((s, i) => (
            <article
              key={s.title}
              className={`rv group relative border border-line bg-panel/40 p-6 hover:-translate-y-1.5 hover:border-acid/40 transition-all duration-400 ${
                i === 1 ? "sm:col-span-2 lg:col-span-1 lg:row-span-1" : ""
              }`}
              style={{ "--rv-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
            >
              <div className="flex items-start justify-between mb-5">
                <span className="font-mono text-[11px] text-dim">
                  {String(i + 1).padStart(2, "0")}/0{skills.length}
                </span>
                <span className="text-dim group-hover:text-acid transition-colors duration-300">
                  {icons[s.icon]}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-mist mb-4">{s.title}</h3>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5 text-[13.5px] text-muted leading-snug">
                    <span className="text-acid/70 font-mono text-[11px] shrink-0">+</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-acid to-transparent transition-all duration-500"
                aria-hidden="true"
              />
            </article>
          ))}

          {/* filler card: languages strip */}
          <article className="rv group relative border border-line2 bg-gradient-to-br from-panel2 to-panel p-6 overflow-hidden">
            <div
              className="absolute inset-0 opacity-30"
              style={{ background: "radial-gradient(320px at 80% 20%, rgba(255,180,84,0.25), transparent 60%)" }}
              aria-hidden="true"
            />
            <div className="relative">
              <span className="font-mono text-[11px] text-amber">// ещё в арсенале</span>
              <h3 className="font-display text-lg font-bold text-mist mt-3 mb-4">Языки, которых не хватило в таблицах</h3>
              <div className="flex flex-wrap gap-2">
                {["Go", "C", "Kotlin", "Java", "PLpgSQL", "WebGL", "WebSocket", "yt-dlp", "Docker/CI", "Let's Encrypt"].map((t) => (
                  <span key={t} className="font-mono text-[11px] border border-line2 px-2.5 py-1 text-ice/80">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
