import type { ReactNode } from "react";

type SectionLabelProps = {
  index: string;
  children: ReactNode;
  tone?: "onLight" | "onDark";
};

export function SectionLabel({
  index,
  children,
  tone = "onLight",
}: SectionLabelProps) {
  const onDark = tone === "onDark";

  return (
    <p
      className={`flex items-baseline gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.24em] ${
        onDark ? "text-paper/60" : "text-muted"
      }`}
    >
      <span className="text-signal">{index}</span>
      <span aria-hidden="true" className={onDark ? "text-paper/30" : "text-ink/30"}>
        /
      </span>
      <span>{children}</span>
    </p>
  );
}
