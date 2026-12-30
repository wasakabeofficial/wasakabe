import { MaterialSymbol } from "../../../common/components";
import { COMPANY } from "../../../common/constants";
import type { Channel } from "../constants/channels";
import { ChannelBroadcast } from "./ChannelBroadcast";

interface ChannelScreenProperties {
  channels: readonly Channel[];
  activeIndex: number;
}

/* La pantalla: marco, imagen, líneas de barrido y su pie. */
export function ChannelScreen({
  channels,
  activeIndex,
}: ChannelScreenProperties) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full rounded-4xl border border-outline-strong/60 bg-linear-to-b from-surface-card to-night p-3 shadow-[0_40px_90px] shadow-black/50 sm:p-4">
        <div className="relative grid min-h-112 overflow-hidden rounded-lg bg-night sm:min-h-96 lg:min-h-112">
          {channels.map((channel, index) => (
            <ChannelBroadcast
              key={channel.identifier}
              channel={channel}
              position={index + 1}
              isActive={index === activeIndex}
            />
          ))}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-scanlines inset-shadow-[0_0_110px] inset-shadow-black/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-gutter-lg text-on-brand/70"
          >
            <span className="font-wordmark text-xs tracking-[0.2em]">
              {COMPANY.name}
            </span>
            <MaterialSymbol name="sensors" />
          </div>
        </div>
      </div>
      <span aria-hidden="true" className="h-6 w-16 bg-surface-card" />
      <span
        aria-hidden="true"
        className="h-2 w-52 rounded-full bg-surface-card"
      />
    </div>
  );
}
