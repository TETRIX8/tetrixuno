import { useEffect, useRef, useState } from "react";
import { profile, githubStats } from "../data/resume";
import { usePrefersReducedMotion, useScramble, useTypewriter } from "../hooks/useFx";

const termLines = [
  "$ git clone https://github.com/TETRIX8.git",
  "$ whoami",
  "Евлоев Абдул-Кадыр · DevOps / Python / Web",
  `$ ak --stats → ${githubStats.total} репозиториев · ${githubStats.public} публичных · с ${githubStats.since}`,
];

function StatChip({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l-2 border-acid/40 pl-3 py-1">
      <div className="font-display text-xl sm:text-2xl font-bold text-mist leading-none">{value}</div>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim mt-1.5">{label}</div>
    </div>
  );
}

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [glitch, setGlitch] = useState(false);
  const glitchTimer = useRef<number | null>(null);
  const { done, current } = useTypewriter(termLines, mounted, 20);

  useEffect(() => {
    setMounted(true);
  }, []);

  /* periodic glitch on the name */
  useEffect(() => {
    if (reduced) return;
    const loop = () => {
      glitchTimer.current = window.setTimeout(() => {
        setGlitch(true);
        window.setTimeout(() => setGlitch(false), 950);
        loop();
      }, 3800 + Math.random() * 3200);
    };
    loop();
    return () => {
      if (glitchTimer.current) window.clearTimeout(glitchTimer.current);
    };
  }, [reduced]);

  const name = useScramble("ЕВЛОЕВ", mounted, 34);
  const name2 = useScramble("АБДУЛ-КАДЫР", mounted, 30);

  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* backdrop */}
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div
        className="absolute -top-40 right-[-10%] w-[46rem] h-[46rem] rounded-full opacity-25"
        style={{ background: "radial-gradient(circle, rgba(83,255,168,0.28), transparent 62%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-30%] left-[-15%] w-[40rem] h-[40rem] rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, rgba(255,180,84,0.3), transparent 60%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8 pt-28 lg:pt-32 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-6 items-center flex-1">
        {/* ---- left: identity ---- */}
        <div>
          <div className="rv is-in flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted mb-6">
            <span className="inline-flex items-center gap-2 border border-line2 px-3 py-1.5 bg-panel/60">
              <span className="w-1.5 h-1.5 rounded-full bg-acid pulse-glow" />
              открыт к предложениям · {profile.version}
            </span>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="border border-line px-3 py-1.5 text-ice hover:border-acid hover:text-acid transition-colors"
            >
              github.com/{profile.handle}
            </a>
          </div>

          <h1 className="font-display font-black leading-[0.95] tracking-tight">
            <span className="glitch-wrap block text-[11vw] sm:text-6xl xl:text-7xl text-mist" data-text={name} data-on={mounted}>
              <span className="hidden sm:inline">{name}</span>
              <span className="sm:hidden">ЕВЛОЕВ</span>
            </span>
            <span
              className={`glitch-wrap block text-[9vw] sm:text-5xl xl:text-6xl ${
                glitch ? "glitching" : ""
              } text-acid`}
              data-text={name2}
            >
              {name2}
            </span>
          </h1>

          <p className="mt-5 font-mono text-sm sm:text-base text-ice/90">
            <span className="text-acid">&gt;_</span> {profile.role} · {profile.age} года
          </p>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            Создаю веб-приложения, API, автоматизацию и инфраструктурные решения. От Bash-скриптов
            развёртывания Nginx/SSL и управления MTProxy до full-stack-платформ, AI-интеграций и
            Telegram-ботов.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group relative overflow-hidden bg-acid text-void font-display text-sm font-bold px-6 py-3.5 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="relative z-10">смотреть проекты</span>
              <span className="absolute inset-0 bg-mist translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="border border-line2 px-6 py-3.5 font-mono text-sm text-ice hover:border-acid hover:text-acid transition-colors duration-300"
            >
              → github/{profile.handle}
            </a>
          </div>

          <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
            <StatChip value={String(githubStats.total)} label="репозиториев" />
            <StatChip value={String(githubStats.public)} label="публичных" />
            <StatChip value={String(githubStats.withReadme)} label="с README" />
            <StatChip value="3+" label="года кода" />
          </div>
        </div>

        {/* ---- right: 3D holo model ---- */}
        <div className="relative h-[420px] sm:h-[520px] lg:h-[600px] select-none">
          <div className="absolute inset-0 border border-line bg-panel/40 backdrop-blur-[2px] overflow-hidden scanlines">
            <div className="holo-scan" aria-hidden="true" />
            {/* companion spawn zone — the 3D model walks over the whole site */}
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative w-44 h-44" aria-hidden="true">
                <div className="absolute inset-0 border border-dashed border-acid/40 rounded-full spin-slow" />
                <div className="absolute inset-5 border border-line2 rounded-full" />
                <div className="absolute inset-0 grid place-items-center font-mono text-[10px] text-acid/80 text-center leading-relaxed">
                  <div>SYNC</div>
                  <div className="text-dim mt-1">companion online</div>
                </div>
              </div>
            </div>
            {/* corner ticks */}
            <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-acid/70" aria-hidden="true" />
            <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-acid/70" aria-hidden="true" />
            <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-acid/70" aria-hidden="true" />
            <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-acid/70" aria-hidden="true" />
            {/* hud labels */}
            <div className="absolute top-4 left-4 font-mono text-[10px] leading-relaxed text-acid/80" aria-hidden="true">
              <div>TETRIX8 // HOLO-COMPANION</div>
              <div className="text-dim">walk: AUTO · scan: ON</div>
              <div className="text-dim">route: scroll-linked</div>
            </div>
            <div className="absolute top-4 right-4 font-mono text-[10px] text-amber/80" aria-hidden="true">
              ● LIVE
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] text-dim" aria-hidden="true">
              <div className="flex gap-1">
                {[3, 5, 2, 6, 4, 7, 3, 5, 6, 2, 4, 5, 3, 6, 4, 5].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 bg-acid/50 pulse-glow"
                    style={{ height: `${h * 3}px`, animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </div>
              <div>листайте вниз — он дойдёт</div>
            </div>
          </div>
        </div>
      </div>

      {/* ---- terminal ---- */}
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8 pb-10 pt-6">
        <div className="rv is-in border border-line bg-abyss/90 font-mono text-[12px] sm:text-[13px]">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-acid/80" />
            <span className="ml-2 text-dim">ak@tetrix: ~/resume — bash</span>
          </div>
          <div className="px-4 py-4 min-h-[128px] leading-[1.9]">
            {done.map((l, i) => (
              <div key={i} className={l.startsWith("$") ? "text-ice" : "text-acid"}>
                {l}
              </div>
            ))}
            <div className="text-ice">
              {current}
              <span className="caret text-acid">▌</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
