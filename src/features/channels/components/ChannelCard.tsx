import { MaterialSymbol } from "../../../common/components";

interface ChannelCardProperties {
  name: string;
  symbol: string;
  description: string;
  address: string;
}

export function ChannelCard({ name, symbol, description, address }: ChannelCardProperties) {
  return (
    <a
      href={address}
      target="_blank"
      rel="noreferrer"
      className="shadow-card hover:shadow-card-hover flex h-full items-center justify-between gap-gutter-md rounded-lg border border-outline bg-surface-card p-gutter-lg transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="flex items-center gap-gutter-md">
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-primary-tint text-primary-deep">
          <MaterialSymbol name={symbol} className="text-title-lg" />
        </span>
        <span className="flex flex-col">
          <span className="font-title text-title-md text-on-surface">{name}</span>
          <span className="font-body text-body-sm text-on-surface-variant">{description}</span>
        </span>
      </span>
      <MaterialSymbol name="arrow_outward" className="shrink-0 text-title-md text-on-surface-variant" />
    </a>
  );
}
