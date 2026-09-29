import { githubStats, profile } from "../data/resume";

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden">
      {/* giant ghost name */}
      <div
        className="pointer-events-none select-none absolute inset-x-0 top-10 font-display font-black text-[16vw] leading-none text-transparent opacity-[0.07] whitespace-nowrap text-center"
        style={{ WebkitTextStroke: "1px rgba(83,255,168,0.5)" }}
        aria-hidden="true"
      >
        TETRIX8
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 pt-40 pb-12">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-end">
          <div>
            <div className="rv font-mono text-xs text-acid tracking-[0.3em] uppercase mb-5">
              05 // контакт
            </div>
            <h2 className="rv font-display text-3xl sm:text-5xl font-extrabold leading-[1.08] max-w-2xl" style={{ "--rv-delay": "80ms" } as React.CSSProperties}>
              Нужен разработчик, который доводит проект{" "}
              <span className="text-acid">до продакшена</span>?
            </h2>
            <p className="rv mt-5 max-w-xl text-[15px] text-muted leading-relaxed" style={{ "--rv-delay": "160ms" } as React.CSSProperties}>
              DevOps trainee / junior · Python / backend · full-stack. Открыт к предложениям,
              фрилансу и стажировкам. Все {githubStats.public} публичных репозитория — открытая
              проверка компетенций.
            </p>
            <div className="rv mt-8 flex flex-wrap gap-4" style={{ "--rv-delay": "240ms" } as React.CSSProperties}>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden bg-acid text-void font-display text-sm font-bold px-7 py-4 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="relative z-10">github.com/{profile.handle}</span>
                <span className="absolute inset-0 bg-mist translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
              <a
                href="#top"
                className="border border-line2 px-7 py-4 font-mono text-sm text-ice hover:border-acid hover:text-acid transition-colors duration-300"
              >
                ↑ наверх
              </a>
            </div>
          </div>

          <div className="rv border border-line bg-panel/40 p-6 font-mono text-[11px] leading-loose text-dim min-w-[240px]" style={{ "--rv-delay": "320ms" } as React.CSSProperties}>
            <div className="text-ice mb-2">// metadata</div>
            <div>резюме сформировано: 29.09.2026</div>
            <div>источник: GitHub API · {profile.handle}</div>
            <div>
              данных: {githubStats.total} реп. / {githubStats.withReadme} README
            </div>
            <div className="text-acid mt-3">status: open_to_work ●</div>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-dim">
          <span>
            © 2026 · {profile.name} · <span className="text-ice">{profile.profileName}</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-acid pulse-glow" aria-hidden="true" />
            собрано на React + Three.js · без шаблонов
          </span>
        </div>
      </div>
    </footer>
  );
}
