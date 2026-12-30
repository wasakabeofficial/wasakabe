interface DisplayHeadingProperties {
  eyebrow: string;
  title: string;
  /** Segunda línea, en degradado y subrayada. */
  highlight: string;
}

/* Titular grande de sección; el subrayado se dibuja al bajar la página. */
export function DisplayHeading({
  eyebrow,
  title,
  highlight,
}: DisplayHeadingProperties) {
  return (
    <header className="flex flex-col items-center gap-gutter-lg text-center">
      <p className="flex items-center gap-gutter-md font-label text-label-mono text-accent-light uppercase">
        <span aria-hidden="true" className="h-px w-10 bg-accent-light" />
        {eyebrow}
        <span aria-hidden="true" className="h-px w-10 bg-accent-light" />
      </p>
      <h2 className="font-condensed text-[clamp(2.25rem,7vw,6rem)] leading-[1.02] font-semibold text-balance text-on-surface uppercase">
        {title}
        <span className="relative mx-auto mt-gutter-sm block w-fit [view-timeline:--heading-highlight_block]">
          <span className="bg-linear-to-r from-accent-light via-[#7fe0c8] to-warm-light bg-clip-text text-transparent">
            {highlight}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 300 20"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-x-0 -bottom-3 h-4 w-full"
          >
            <path
              d="M3 15 C 70 4, 190 2, 297 9"
              pathLength="1"
              className="stroke-warm-light scroll-driven:animate-swash-draw scroll-driven:[stroke-dasharray:1] scroll-driven:[animation-timeline:--heading-highlight] scroll-driven:[animation-range:entry_100%_cover_45%]"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h2>
    </header>
  );
}
