import type { CSSProperties } from "react";
import type { Channel } from "../constants/channels";
import { ChannelLogo } from "./ChannelLogo";

interface ChannelSelectorProperties {
  channels: readonly Channel[];
  activeIndex: number;
  isPaused: boolean;
  onSelect: (index: number) => void;
}

/* El control remoto. La barra del canal activo marca cuánto falta para pasar al siguiente. */
export function ChannelSelector({
  channels,
  activeIndex,
  isPaused,
  onSelect,
}: ChannelSelectorProperties) {
  return (
    <ul className="grid grid-cols-4 gap-gutter-sm sm:gap-gutter-md">
      {channels.map((channel, index) => (
        <li
          key={channel.identifier}
          style={{ "--brand-color": channel.color } as CSSProperties}
        >
          <button
            type="button"
            onClick={() => onSelect(index)}
            aria-pressed={index === activeIndex}
            className="group relative flex w-full cursor-pointer items-center justify-center gap-gutter-sm overflow-hidden rounded-xl border border-on-brand/10 bg-surface-card/60 px-2 py-4 font-condensed text-lg font-semibold text-on-surface-variant uppercase transition-colors hover:text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light aria-pressed:border-(--brand-color) aria-pressed:bg-surface-card aria-pressed:text-on-brand"
          >
            <ChannelLogo
              identifier={channel.identifier}
              className="size-6 shrink-0 group-aria-pressed:text-(--brand-color)"
            />
            <span className="sr-only sm:not-sr-only">{channel.name}</span>
            {index === activeIndex && (
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-(--brand-color) ${isPaused ? "" : "animate-channel-progress motion-reduce:animate-none"}`}
              />
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}
