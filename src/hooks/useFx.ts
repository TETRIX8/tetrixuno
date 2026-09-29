import { useCallback, useEffect, useRef, useState } from "react";

/* prefers-reduced-motion */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduced;
}

/* intersection-observer reveal */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.15
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* count-up number */
export function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!start) return;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration, reduced]);
  return value;
}

const GLYPHS = "АБВГДЕЖЗИКЛМНПРСТУФХЦЧШЯ#$%&*<>/=01";

/* scramble-decode text */
export function useScramble(text: string, active: boolean, speed = 28) {
  const [display, setDisplay] = useState(text);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setDisplay(text);
      return;
    }
    let frame = 0;
    let raf = 0;
    let last = 0;
    const total = text.length;
    const step = (now: number) => {
      if (now - last >= speed) {
        last = now;
        frame++;
        const locked = Math.floor(frame / 2.2);
        let out = "";
        for (let i = 0; i < total; i++) {
          const ch = text[i];
          if (ch === " " || ch === "\n") out += ch;
          else if (i < locked) out += ch;
          else
            out +=
              GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setDisplay(out);
        if (locked >= total) return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, active, speed, reduced]);
  return display;
}

/* typewriter lines for terminal */
export function useTypewriter(lines: string[], active: boolean, charMs = 22) {
  const [done, setDone] = useState<string[]>([]);
  const [current, setCurrent] = useState("");
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setDone(lines);
      setCurrent("");
      return;
    }
    let li = 0;
    let ci = 0;
    let raf = 0;
    let last = 0;
    const step = (now: number) => {
      if (now - last >= charMs) {
        last = now;
        const line = lines[li];
        ci++;
        if (ci >= line.length) {
          setDone((d) => [...d, line]);
          setCurrent("");
          li++;
          ci = 0;
          if (li >= lines.length) return;
        } else {
          setCurrent(line.slice(0, ci));
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, lines, charMs, reduced]);
  return { done, current };
}

/* pointer tilt for cards */
export function useTilt<T extends HTMLElement = HTMLDivElement>(max = 6) {
  const ref = useRef<T | null>(null);
  const onMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
    },
    [max]
  );
  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  }, []);
  return { ref, onMove, onLeave };
}
