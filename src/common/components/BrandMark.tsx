import { COMPANY } from "../constants";
import { BrandMonogram } from "./BrandMonogram";

type BrandMarkSize = "regular" | "compact";

interface BrandMarkProperties {
  size?: BrandMarkSize;
}

const SIZE_CLASSES: Record<
  BrandMarkSize,
  { monogram: string; wordmark: string }
> = {
  regular: { monogram: "h-11", wordmark: "text-sm sm:text-base" },
  compact: { monogram: "h-9", wordmark: "text-sm" },
};

export function BrandMark({ size = "regular" }: BrandMarkProperties) {
  return (
    <span className="group flex items-center gap-3">
      <BrandMonogram
        className={`w-auto shrink-0 drop-shadow-[0_3px_8px_rgb(0_0_0/0.55)] transition duration-300 group-hover:brightness-110 ${SIZE_CLASSES[size].monogram}`}
      />
      <span className="flex flex-col gap-1.5">
        <span
          className={`bg-linear-to-b from-white via-[#dbe6ee] to-[#93a9ba] bg-clip-text font-wordmark leading-none tracking-[0.16em] text-transparent [-webkit-text-stroke:0.45px_#dbe6ee] ${SIZE_CLASSES[size].wordmark}`}
        >
          {COMPANY.name}
        </span>
        <span
          aria-hidden="true"
          className="h-0.5 bg-linear-to-r from-accent-light via-accent-light/60 to-transparent"
        />
      </span>
    </span>
  );
}
