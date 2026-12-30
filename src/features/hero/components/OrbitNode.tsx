import { MaterialSymbol } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import type { OrbitPosition } from "../lib/calculate-orbit-position";
import type { HeroHighlight } from "../types/hero-highlight";

interface OrbitNodeProperties {
  highlight: HeroHighlight;
  position: OrbitPosition;
  isActive: boolean;
  onActivate: () => void;
  onRelease: () => void;
}

export function OrbitNode({ highlight, position, isActive, onActivate, onRelease }: OrbitNodeProperties) {
  return (
    <li
      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${position.horizontalPercent}%`, top: `${position.verticalPercent}%` }}
    >
      <a
        href={`#${SECTION_ANCHORS.services}`}
        onPointerEnter={onActivate}
        onPointerLeave={onRelease}
        onFocus={onActivate}
        onBlur={onRelease}
        className="relative flex flex-col items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
      >
        <span
          className={`grid size-11 place-items-center rounded-full border text-title-lg transition duration-300 @md:size-14 @md:text-2xl @2xl:size-16 @2xl:text-3xl ${
            isActive
              ? "scale-115 border-warm-light bg-warm-light text-night shadow-[0_0_28px_rgb(244_217_160/0.65)]"
              : "border-accent-light/50 bg-surface-card text-primary-deep"
          }`}
        >
          <MaterialSymbol name={highlight.symbol} />
        </span>
        <span
          className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-night/85 px-2.5 py-0.5 font-body text-xs font-semibold whitespace-nowrap transition-colors @md:text-sm @2xl:px-3.5 @2xl:py-1 @2xl:text-base ${
            position.isUpperHalf ? "bottom-full mb-2" : "top-full mt-2"
          } ${isActive ? "text-warm-light" : "text-on-dark"}`}
        >
          {highlight.label}
        </span>
      </a>
    </li>
  );
}
