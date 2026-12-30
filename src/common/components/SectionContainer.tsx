import type { ReactNode } from "react";

interface SectionContainerProperties {
  anchor: string;
  tone: "grid" | "alternate";
  children: ReactNode;
  layoutClassName?: string;
}

const TONE_CLASSES: Record<SectionContainerProperties["tone"], string> = {
  grid: "bg-surface bg-grid bg-size-[44px_44px]",
  alternate: "bg-surface-alt",
};

export function SectionContainer({
  anchor,
  tone,
  children,
  layoutClassName = "flex flex-col gap-12",
}: SectionContainerProperties) {
  return (
    <section
      id={anchor}
      className={`scroll-mt-20 border-t border-outline py-section ${TONE_CLASSES[tone]}`}
    >
      <div className={`mx-auto max-w-6xl px-gutter-xl ${layoutClassName}`}>
        {children}
      </div>
    </section>
  );
}
