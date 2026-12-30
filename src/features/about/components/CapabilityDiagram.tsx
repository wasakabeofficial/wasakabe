import type { CSSProperties } from "react";
import { BrandMonogram } from "../../../common/components";
import type { CapabilityGroup } from "../constants/about-content";

/* Posición final de cada círculo y de su nombre, y el punto del que parte antes de juntarse. */
const PLACE_CLASSES: Record<
  CapabilityGroup["place"],
  { circle: string; label: string }
> = {
  top: {
    circle: "top-[2%] left-[19%] [--start-x:0px] [--start-y:-24%]",
    label: "top-[22%] left-1/2",
  },
  left: {
    circle: "top-[34%] left-[1%] [--start-x:-24%] [--start-y:18%]",
    label: "top-[66%] left-[33%]",
  },
  right: {
    circle: "top-[34%] left-[37%] [--start-x:24%] [--start-y:18%]",
    label: "top-[66%] left-[67%]",
  },
};

const CIRCLE_CLASSES = [
  "absolute aspect-square w-[62%] rounded-full border border-(--group-color)/70 mix-blend-screen",
  "bg-radial from-(--group-color)/10 to-(--group-color)/26",
  "transition-[box-shadow,background-color] duration-400 motion-reduce:transition-none",
  "data-[highlighted=true]:bg-(--group-color)/18",
  "data-[highlighted=true]:shadow-[0_0_50px] data-[highlighted=true]:shadow-(color:--group-color)/45",
  "data-[highlighted=true]:inset-shadow-[0_0_40px] data-[highlighted=true]:inset-shadow-(color:--group-color)/30",
  "scroll-driven:animate-about-merge scroll-driven:[animation-timeline:--about-diagram] scroll-driven:[animation-range:entry_20%_cover_48%]",
].join(" ");

const CORE_CLASSES = [
  "pointer-events-none absolute top-[54%] left-1/2 w-[17%] -translate-x-1/2 -translate-y-1/2",
  "scroll-driven:animate-about-core scroll-driven:[animation-timeline:--about-diagram] scroll-driven:[animation-range:cover_32%_cover_50%]",
].join(" ");

interface CapabilityDiagramProperties {
  groups: readonly CapabilityGroup[];
  highlightedTitle: string | null;
  onHighlight: (title: string | null) => void;
}

/* Tres círculos que se juntan al bajar la página: donde se cruzan está la marca. */
export function CapabilityDiagram({
  groups,
  highlightedTitle,
  onHighlight,
}: CapabilityDiagramProperties) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-120 [view-timeline:--about-diagram_block]"
    >
      {groups.map((group) => (
        <div
          key={group.title}
          className={`${CIRCLE_CLASSES} ${PLACE_CLASSES[group.place].circle}`}
          data-highlighted={highlightedTitle === group.title}
          style={{ "--group-color": group.color } as CSSProperties}
          onPointerEnter={() => onHighlight(group.title)}
          onPointerLeave={() => onHighlight(null)}
        >
          <span
            className={`absolute -translate-x-1/2 -translate-y-1/2 font-condensed text-base font-semibold whitespace-nowrap text-(--group-color) uppercase sm:text-title-lg ${PLACE_CLASSES[group.place].label}`}
          >
            {group.title}
          </span>
        </div>
      ))}
      <div className={CORE_CLASSES}>
        <BrandMonogram className="w-full drop-shadow-[0_6px_16px_rgb(0_0_0/0.7)]" />
      </div>
    </div>
  );
}
