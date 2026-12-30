import type { CSSProperties } from "react";
import { MaterialSymbol } from "../../../common/components";
import { CHANNELS_CONTENT, type Channel } from "../constants/channels";
import { ChannelLogo } from "./ChannelLogo";

interface ChannelBroadcastProperties {
  channel: Channel;
  position: number;
  isActive: boolean;
}

/* Lo que se ve en pantalla al sintonizar un canal. Todos ocupan el mismo lugar y solo el activo se muestra. */
export function ChannelBroadcast({
  channel,
  position,
  isActive,
}: ChannelBroadcastProperties) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-gutter-lg bg-radial-[at_28%_50%] from-(--brand-color)/80 via-(--brand-color)/20 to-transparent to-75% px-gutter-lg py-16 text-center opacity-0 [grid-area:1/1] data-[active=true]:animate-channel-tune data-[active=true]:opacity-100 motion-reduce:data-[active=true]:animate-none sm:flex-row sm:gap-12 sm:text-left"
      style={{ "--brand-color": channel.color } as CSSProperties}
      data-active={isActive}
      inert={!isActive}
    >
      <ChannelLogo
        identifier={channel.identifier}
        className="size-28 shrink-0 text-on-brand drop-shadow-[0_0_36px_var(--brand-color)] sm:size-40 lg:size-52"
      />
      <div className="flex min-w-0 flex-col items-center gap-gutter-sm sm:items-start">
        <p
          aria-hidden="true"
          className="font-label text-label-mono text-on-dark"
        >
          CH {String(position).padStart(2, "0")}
        </p>
        <h3 className="font-condensed text-[clamp(2.75rem,7vw,5.5rem)] leading-none font-semibold text-on-brand uppercase">
          {channel.name}
        </h3>
        <p className="font-body text-body-lg text-on-dark">
          {channel.description}
        </p>
        <a
          href={channel.address}
          target="_blank"
          rel="noreferrer"
          aria-label={`${CHANNELS_CONTENT.action} de ${channel.name}`}
          className="mt-gutter-sm inline-flex items-center gap-gutter-sm rounded-full bg-on-brand px-6 py-3 font-body text-label-lg text-night transition-colors hover:bg-(--brand-color) hover:text-on-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-brand"
        >
          {CHANNELS_CONTENT.action}
          <MaterialSymbol name="arrow_outward" className="text-[1.25rem]!" />
        </a>
      </div>
    </div>
  );
}
