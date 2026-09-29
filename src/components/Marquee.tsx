import { marqueeItems } from "../data/resume";

export default function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee-hover relative border-y border-line bg-abyss/80 overflow-hidden py-4 select-none">
      <div className="marquee-track flex w-max items-center">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 whitespace-nowrap">
            <span className="font-display text-sm sm:text-base font-semibold uppercase tracking-wide text-mist/80">
              {item}
            </span>
            <span className="font-mono text-acid text-sm" aria-hidden="true">
              //
            </span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}
