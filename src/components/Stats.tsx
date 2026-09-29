import { githubStats, langStats } from "../data/resume";
import { useCountUp, useReveal } from "../hooks/useFx";

function BigStat({
  value,
  label,
  sub,
  start,
  delay,
}: {
  value: number;
  label: string;
  sub: string;
  start: boolean;
  delay: number;
}) {
  const n = useCountUp(value, start, 1500 + delay);
  return (
    <div
      className="rv group relative border border-line bg-panel/40 p-5 sm:p-6 overflow-hidden hover:border-acid/40 transition-colors duration-300"
      style={{ "--rv-delay": `${delay}ms` } as React.CSSProperties}
    >
      <div
        className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(circle, rgba(83,255,168,0.16), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="font-display text-4xl sm:text-5xl font-extrabold text-mist tabular-nums">
        {n}
        <span className="text-acid">+</span>
      </div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ice/80">{label}</div>
      <div className="mt-1 font-mono text-[10px] text-dim">{sub}</div>
    </div>
  );
}

export default function Stats() {
  const { ref, inView } = useReveal<HTMLDivElement>(0.08);
  const max = Math.max(...langStats.map((l) => l.count ?? 0));

  return (
    <section id="stats" className="relative py-24 lg:py-32 bg-abyss/60 border-y border-line">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      <div ref={ref} className={`relative mx-auto max-w-7xl px-5 lg:px-8 ${inView ? "is-in" : ""}`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="rv font-mono text-xs text-acid tracking-[0.3em] uppercase mb-4">
              02 // статистика github
            </div>
            <h2 className="rv font-display text-4xl sm:text-5xl font-extrabold leading-tight" style={{ "--rv-delay": "80ms" } as React.CSSProperties}>
              <span className="line-mask"><span>Числа</span></span>
              <span className="line-mask"><span>
                говорят: <span className="text-acid">156</span>
              </span></span>
            </h2>
          </div>
          <p className="rv max-w-sm text-sm text-muted leading-relaxed" style={{ "--rv-delay": "160ms" } as React.CSSProperties}>
            Полная выгрузка профиля <span className="font-mono text-ice">TETRIX8</span> по GitHub API:
            собственные репозитории, публичная и приватная часть, наличие документации.
          </p>
        </div>

        {/* counters */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          <BigStat value={githubStats.total} label="всего репозиториев" sub="доступно аккаунту" start={inView} delay={0} />
          <BigStat value={githubStats.own} label="собственных" sub="владелец — TETRIX8" start={inView} delay={80} />
          <BigStat value={githubStats.public} label="публичных" sub="открытый код и README" start={inView} delay={160} />
          <BigStat value={githubStats.private} label="приватных" sub="доступ только по правам" start={inView} delay={240} />
          <BigStat value={githubStats.original} label="оригинальных" sub="публичных, не форки" start={inView} delay={320} />
          <BigStat value={githubStats.forks} label="форков" sub="чужих проектов" start={inView} delay={400} />
          <BigStat value={githubStats.withReadme} label="с README" sub="задокументировано" start={inView} delay={480} />
          <div className="rv relative border border-dashed border-line2 bg-transparent p-5 sm:p-6 flex flex-col justify-center" style={{ "--rv-delay": "560ms" } as React.CSSProperties}>
            <div className="font-mono text-xs text-amber uppercase tracking-[0.2em]">активность</div>
            <div className="mt-3 font-display text-lg font-bold text-mist leading-snug">
              {githubStats.since} →
              <br />
              пик: {githubStats.peak}
            </div>
            <div className="mt-3 flex gap-1" aria-hidden="true">
              {[2, 3, 2, 4, 3, 5, 4, 6, 5, 8, 7, 10].map((h, i) => (
                <span
                  key={i}
                  className="w-full bg-acid/60 pulse-glow"
                  style={{ height: `${h * 2.4}px`, animationDelay: `${i * 90}ms` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* languages */}
        <div className="mt-14 grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-16">
          <div>
            <h3 className="rv font-mono text-xs uppercase tracking-[0.3em] text-acid mb-6">
              // языки по репозиториям
            </h3>
            <div className="space-y-5">
              {langStats.map((l, i) => (
                <div key={l.name} className="rv" style={{ "--rv-delay": `${i * 70}ms` } as React.CSSProperties}>
                  <div className="flex justify-between font-mono text-xs mb-2">
                    <span className="text-ice">{l.name}</span>
                    <span className={l.count ? "text-acid" : "text-dim"}>
                      {l.count ? `${l.count} реп.` : "база"}
                    </span>
                  </div>
                  <div className="h-2 bg-panel border border-line overflow-hidden">
                    <div
                      className="bar-fill h-full bg-gradient-to-r from-acid-dim to-acid"
                      style={{
                        width: l.count ? `${(l.count / max) * 100}%` : "6%",
                        "--rv-delay": `${i * 90}ms`,
                      } as React.CSSProperties}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rv border border-line bg-panel/40 p-6 self-start" style={{ "--rv-delay": "200ms" } as React.CSSProperties}>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-amber mb-5">
              // факты профиля
            </div>
            <ul className="space-y-4 font-mono text-[13px] leading-relaxed">
              {[
                ["handle", "github.com/TETRIX8"],
                ["имя профиля", "AK project"],
                ["первый репозиторий", githubStats.since],
                ["пик активности", githubStats.peak],
                ["документация", `${githubStats.withReadme} из ${githubStats.public} публ.`],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between gap-4 border-b border-line/60 pb-3">
                  <span className="text-dim">{k}</span>
                  <span className="text-mist text-right">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
