import { BrandMonogram } from "../../../common/components";

/* El timbre de la carta, con su matasellos encima. */
export function PostageStamp() {
  return (
    <div aria-hidden="true" className="relative shrink-0">
      <div className="rotate-3 border-[6px] border-dotted border-paper bg-brand p-1.5 shadow-lg shadow-brand/30">
        <div className="border border-on-brand/25 p-2 sm:p-3">
          <BrandMonogram className="w-12 sm:w-16" />
        </div>
      </div>
      <svg
        viewBox="0 0 120 60"
        fill="none"
        className="absolute top-8 -left-20 w-28 -rotate-12 stroke-brand/45 sm:top-10 sm:-left-24 sm:w-32"
        strokeWidth="1.5"
      >
        <circle cx="90" cy="30" r="26" />
        <circle cx="90" cy="30" r="20" />
        <path d="M2 18q10-6 20 0t20 0 20 0M2 30q10-6 20 0t20 0 20 0M2 42q10-6 20 0t20 0 20 0" />
      </svg>
    </div>
  );
}
