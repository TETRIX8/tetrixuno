import { education, profile } from "../data/resume";

const focus = [
  "DevOps-автоматизация",
  "прокси-инфраструктура",
  "Python / backend",
  "TypeScript / frontend",
  "AI-интеграции",
  "веб-скрейпинг",
  "Telegram-боты",
  "образовательные платформы",
  "сервисы загрузки медиа",
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16">
        {/* sticky heading */}
        <div className="lg:sticky lg:top-28 self-start">
          <div className="rv">
            <div className="font-mono text-xs text-acid tracking-[0.3em] uppercase mb-4">
              01 // обзор
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
              <span className="line-mask"><span>Профиль</span></span>
              <span className="line-mask"><span className="text-acid">разработчика</span></span>
            </h2>
            <div className="mt-6 h-px w-24 bg-gradient-to-r from-acid to-transparent" />
            <p className="mt-6 font-mono text-xs text-dim leading-relaxed">
              {profile.profileName} — рабочий псевдоним.
              <br />
              Все проекты проверяемы по открытому GitHub.
            </p>
          </div>
        </div>

        <div>
          <p className="rv text-lg sm:text-2xl leading-relaxed text-mist font-light max-w-3xl" style={{ "--rv-delay": "80ms" } as React.CSSProperties}>
            {profile.summary}
          </p>
          <p className="rv mt-6 max-w-3xl text-[15px] leading-relaxed text-muted border-l-2 border-amber/50 pl-5" style={{ "--rv-delay": "160ms" } as React.CSSProperties}>
            {profile.summary2}
          </p>

          <div className="rv mt-8 flex flex-wrap gap-2.5" style={{ "--rv-delay": "240ms" } as React.CSSProperties}>
            {focus.map((f) => (
              <span
                key={f}
                className="border border-line2 bg-panel/50 px-3.5 py-1.5 font-mono text-xs text-ice hover:border-acid hover:text-acid hover:-translate-y-0.5 transition-all duration-300 cursor-default"
              >
                {f}
              </span>
            ))}
          </div>

          {/* education */}
          <div className="mt-14">
            <h3 className="rv font-mono text-xs uppercase tracking-[0.3em] text-acid mb-5">
              // образование
            </h3>
            <div className="space-y-4">
              {education.map((e, i) => (
                <div
                  key={e.title}
                  className={`rv rv-left flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 border border-line bg-panel/40 p-5 hover:border-line2 transition-colors duration-300`}
                  style={{ "--rv-delay": `${i * 110}ms` } as React.CSSProperties}
                >
                  <div className="font-mono text-xs text-amber sm:w-48 shrink-0">{e.period}</div>
                  <div className="flex-1">
                    <div className="font-display text-base sm:text-lg font-bold text-mist">{e.title}</div>
                    <div className="text-sm text-muted mt-1">{e.place}</div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-acid border border-acid/30 px-2.5 py-1 self-start sm:self-center">
                    {e.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
