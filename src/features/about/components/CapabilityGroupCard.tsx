import { MaterialSymbol, SurfaceCard } from "../../../common/components";

interface CapabilityGroupCardProperties {
  title: string;
  symbol: string;
  tone: "highlight" | "neutral";
  capabilities: readonly string[];
}

const CHIP_TONE_CLASSES: Record<CapabilityGroupCardProperties["tone"], string> = {
  highlight: "bg-primary-tint font-semibold text-on-primary-tint",
  neutral: "border border-outline bg-surface-alt text-on-surface",
};

export function CapabilityGroupCard({ title, symbol, tone, capabilities }: CapabilityGroupCardProperties) {
  return (
    <SurfaceCard className="flex flex-col gap-gutter-md rounded-xl p-gutter-xl">
      <div className="flex items-center justify-between gap-gutter-md">
        <h3 className="font-title text-title-md text-on-surface">{title}</h3>
        <MaterialSymbol name={symbol} className="text-title-lg text-primary" />
      </div>
      <ul className="flex flex-wrap gap-gutter-sm">
        {capabilities.map((capability) => (
          <li key={capability} className={`rounded-full px-gutter-md py-1.5 font-body text-body-sm ${CHIP_TONE_CLASSES[tone]}`}>
            {capability}
          </li>
        ))}
      </ul>
    </SurfaceCard>
  );
}
