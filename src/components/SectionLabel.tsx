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
      className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${
        onDark ? "text-paper/65" : "text-muted"
      }`}
    >
      <span className="text-signal">{index}</span>
      <span
        aria-hidden="true"
        className={`h-px w-8 ${onDark ? "bg-paper/25" : "bg-ink/20"}`}
      />
      <span>{children}</span>
    </p>
  );
}
