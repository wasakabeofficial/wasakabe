import { COMPANY } from "../constants";

interface BrandMarkProperties {
  size?: "regular" | "compact";
}

const MONOGRAM_SIZE_CLASSES: Record<NonNullable<BrandMarkProperties["size"]>, string> = {
  regular: "size-9",
  compact: "size-8",
};

export function BrandMark({ size = "regular" }: BrandMarkProperties) {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-base bg-accent-light font-display text-body-sm font-extrabold tracking-tight text-on-accent-light ${MONOGRAM_SIZE_CLASSES[size]}`}
      >
        {COMPANY.monogram}
      </span>
      <span className="font-headline text-title-md tracking-tight text-on-brand">{COMPANY.name}</span>
    </span>
  );
}
