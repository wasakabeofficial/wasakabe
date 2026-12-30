import { MaterialSymbol } from "../MaterialSymbol";

interface ShowcaseControlsProperties {
  position: number;
  total: number;
  previousLabel: string;
  nextLabel: string;
  onPrevious: () => void;
  onNext: () => void;
}

const ARROW_CLASSES =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-on-brand/40 text-2xl text-on-brand transition-colors hover:border-warm-light hover:text-warm-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light";

export function ShowcaseControls({
  position,
  total,
  previousLabel,
  nextLabel,
  onPrevious,
  onNext,
}: ShowcaseControlsProperties) {
  return (
    <div className="flex items-center gap-gutter-md">
      <button
        type="button"
        onClick={onPrevious}
        aria-label={previousLabel}
        className={ARROW_CLASSES}
      >
        <MaterialSymbol name="chevron_left" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={nextLabel}
        className={ARROW_CLASSES}
      >
        <MaterialSymbol name="chevron_right" />
      </button>
      <span aria-hidden="true" className="h-0.5 flex-1 bg-on-brand/20">
        <span
          className="block h-full bg-warm-light transition-[width] duration-500"
          style={{ width: `${(position / total) * 100}%` }}
        />
      </span>
      <span
        aria-hidden="true"
        className="font-condensed text-3xl font-semibold text-on-brand"
      >
        {String(position).padStart(2, "0")}
      </span>
    </div>
  );
}
