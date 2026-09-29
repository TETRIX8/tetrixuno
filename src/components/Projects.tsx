import { useMemo, useState } from "react";
import { allProjects, featuredProjects, forks, githubStats, profile, type Project } from "../data/resume";
import { useTilt } from "../hooks/useFx";

const url = (name: string) => `https://github.com/${profile.handle}/${name}`;

/* ---------- featured card ---------- */
function FeaturedCard({ p, i }: { p: Project; i: number }) {
  const { ref, onMove, onLeave } = useTilt<HTMLAnchorElement>(6);
  return (
    <a
      href={url(p.name)}
      target="_blank"
      rel="noreferrer"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="rv proj-card group block border border-line bg-panel/50 p-5 sm:p-6 will-change-transform"
      style={{ "--rv-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] border border-acid/30 bg-acid/5 text-acid px-2.5 py-1">
          {p.cat}
        </span>
        <span className="flex items-center gap-2 font-mono text-[11px] text-dim">
          <span className="text-amber" title="избранный проект" aria-hidden="true">
            ★
          </span>
          {p.lang}
        </span>
      </div>
      <h3 className="font-mono text-base sm:text-lg font-bold text-mist group-hover:text-acid transition-colors duration-300 break-all">
        {p.name}
      </h3>
      <div className="mt-1.5 font-mono text-[11px] text-amber/80">{p.role}</div>
      <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{p.desc}</p>
      <div className="mt-5 flex items-center gap-2 font-mono text-[11px] text-dim group-hover:text-acid transition-colors duration-300">
        <span>github/{profile.handle}/{p.name}</span>
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M3 13 13 3M6 3h7v7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </a>
  );
}

/* ---------- registry card ---------- */
function RegistryCard({ p, i }: { p: Project; i: number }) {
  return (
    <a
      href={url(p.name)}
      target="_blank"
      rel="noreferrer"
      className="rv group flex items-start gap-3 border border-line bg-panel/30 p-4 hover:border-acid/40 hover:bg-panel/60 transition-colors duration-300"
      style={{ "--rv-delay": `${(i % 6) * 55}ms` } as React.CSSProperties}
    >
      <svg viewBox="0 0 16 16" className="w-4 h-4 mt-0.5 shrink-0 text-dim group-hover:text-acid transition-colors" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[13px] font-semibold text-mist group-hover:text-acid transition-colors truncate">
            {p.name}
          </span>
          <span className="font-mono text-[10px] text-dim shrink-0">{p.lang}</span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-muted line-clamp-2">{p.desc}</p>
      </div>
    </a>
  );
}

/* ---------- section ---------- */
export default function Projects() {
  const [tab, setTab] = useState<"pub" | "fork">("pub");
  const [cat, setCat] = useState("Все");
  const [q, setQ] = useState("");

  const cats = useMemo(() => {
    const src = tab === "pub" ? allProjects : forks;
    return ["Все", ...Array.from(new Set(src.map((p) => p.cat)))];
  }, [tab]);

  const list = useMemo(() => {
    const src = tab === "pub" ? allProjects : forks;
    const c = cats.includes(cat) ? cat : "Все";
    return src.filter((p) => (c === "Все" || p.cat === c)).filter(
      (p) =>
        q.trim() === "" ||
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.desc.toLowerCase().includes(q.toLowerCase())
    );
  }, [tab, cat, q, cats]);

  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-abyss/60 border-y border-line">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="rv font-mono text-xs text-acid tracking-[0.3em] uppercase mb-4">
              04 // портфолио
            </div>
            <h2 className="rv font-display text-4xl sm:text-5xl font-extrabold leading-tight" style={{ "--rv-delay": "80ms" } as React.CSSProperties}>
              <span className="line-mask"><span>Проекты</span></span>
              <span className="line-mask"><span>
                — <span className="text-acid">{allProjects.length + forks.length}+</span> в реестре
              </span></span>
            </h2>
          </div>
          <p className="rv max-w-sm text-sm text-muted leading-relaxed" style={{ "--rv-delay": "160ms" } as React.CSSProperties}>
            Избранные работы с разбором + полный реестр публичных репозиториев. Каждый проект
            открывается на GitHub.
          </p>
        </div>

        {/* featured */}
        <h3 className="rv font-mono text-xs uppercase tracking-[0.3em] text-acid mb-6">
          // избранные · {featuredProjects.length}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredProjects.map((p, i) => (
            <FeaturedCard key={p.name} p={p} i={i} />
          ))}
        </div>

        {/* registry */}
        <div className="mt-16">
          <div className="rv flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 mb-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-acid shrink-0">
              // полный реестр
            </h3>

            <div className="flex border border-line w-fit">
              {(
                [
                  ["pub", `публичные · ${allProjects.length}`],
                  ["fork", `форки · ${forks.length}`],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => {
                    setTab(k);
                    setCat("Все");
                    setQ("");
                  }}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors duration-300 ${
                    tab === k ? "bg-acid text-void font-bold" : "text-muted hover:text-mist"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="поиск по реестру…"
              className="flex-1 lg:max-w-xs bg-panel border border-line px-4 py-2 font-mono text-xs text-mist placeholder:text-dim focus:outline-none focus:border-acid/60 transition-colors"
            />
          </div>

          <div className="rv flex flex-wrap gap-2 mb-6">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3.5 py-1.5 font-mono text-[11px] border transition-all duration-300 ${
                  cat === c
                    ? "border-acid bg-acid/10 text-acid"
                    : "border-line text-muted hover:border-line2 hover:text-mist"
                }`}
              >
                {c}
              </button>
            ))}
            <span className="ml-auto self-center font-mono text-[11px] text-dim">
              найдено: {list.length}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {list.map((p, i) => (
              <RegistryCard key={`${tab}-${p.name}`} p={p} i={i} />
            ))}
          </div>
          {list.length === 0 && (
            <div className="border border-dashed border-line2 p-10 text-center font-mono text-sm text-dim">
              по запросу «{q}» ничего не найдено
            </div>
          )}

          {/* private note */}
          <div className="rv mt-8 flex flex-col sm:flex-row sm:items-center gap-4 border border-line2 border-dashed p-5">
            <span className="grid place-items-center w-10 h-10 border border-amber/40 text-amber shrink-0" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
                <rect x="5" y="11" width="14" height="9" rx="1" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" strokeLinecap="round" />
              </svg>
            </span>
            <p className="text-sm text-muted leading-relaxed">
              Ещё <span className="font-mono text-amber">{githubStats.private} приватных репозиторий</span>{" "}
              (коммерческие заказы, внутренняя автоматизация, эксперименты) — названия и содержимое
              намеренно не публикуются, детали раскрою на собеседовании при NDA.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
