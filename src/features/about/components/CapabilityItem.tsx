import type { CSSProperties } from "react";
import type { CapabilityGroup } from "../constants/about-content";

interface CapabilityItemProperties {
  group: CapabilityGroup;
  isHighlighted: boolean;
  onHighlight: (title: string | null) => void;
}

export function CapabilityItem({
  group,
  isHighlighted,
  onHighlight,
}: CapabilityItemProperties) {
  return (
    <li
      className="flex flex-col gap-gutter-xs border-l-3 border-l-(--group-color)/35 py-gutter-md pl-gutter-lg transition-[border-color,background-color,translate] duration-300 motion-reduce:transition-none data-[highlighted=true]:translate-x-1.5 data-[highlighted=true]:border-l-(--group-color) data-[highlighted=true]:bg-(--group-color)/9"
      data-highlighted={isHighlighted}
      style={{ "--group-color": group.color } as CSSProperties}
      onPointerEnter={() => onHighlight(group.title)}
      onPointerLeave={() => onHighlight(null)}
    >
      <h3 className="font-condensed text-3xl leading-tight font-semibold text-on-surface uppercase">
        {group.title}{" "}
        <span className="text-(--group-color)">{group.slogan}</span>
      </h3>
      <p className="font-body text-body-md text-on-dark">
        {group.capabilities.join(" · ")}
      </p>
    </li>
  );
}
