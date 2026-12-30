import { MaterialSymbol, SurfaceCard } from "../../../common/components";

interface ProcessStepCardProperties {
  position: number;
  title: string;
  symbol: string;
  description: string;
}

export function ProcessStepCard({ position, title, symbol, description }: ProcessStepCardProperties) {
  return (
    <SurfaceCard as="article" className="flex h-full flex-col gap-gutter-md rounded-lg p-gutter-xl">
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary-tint font-label text-label-mono text-primary-deep">
          {String(position).padStart(2, "0")}
        </span>
        <MaterialSymbol name={symbol} className="text-title-lg text-primary" />
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <h3 className="font-title text-title-md text-on-surface">{title}</h3>
        <p className="font-body text-body-sm text-pretty text-on-surface-variant">{description}</p>
      </div>
    </SurfaceCard>
  );
}
