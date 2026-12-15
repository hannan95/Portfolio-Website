import { Star } from "@/components/icons";

const items = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "React",
  "Responsive by default",
  "Performance-first",
  "Clear communication",
];

export function Marquee() {
  return (
    <div
      className="marquee overflow-hidden border-y-2 border-ink bg-signal py-4 text-ink"
      role="img"
      aria-label={`Tools and strengths: ${items.join(", ")}`}
    >
      <div
        aria-hidden="true"
        className="marquee-track flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.2em] sm:text-sm"
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8">
            {items.map((item) => (
              <span key={item} className="flex items-center gap-8">
                {item}
                <Star className="h-3.5 w-3.5 shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
