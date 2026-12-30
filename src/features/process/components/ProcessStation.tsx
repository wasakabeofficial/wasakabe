import type { CSSProperties } from "react";
import { MaterialSymbol } from "../../../common/components";
import type { ProcessStep } from "../constants/process-steps";

interface ProcessStationProperties {
  step: ProcessStep;
  position: number;
  /** La última etapa es el destino del recorrido y se muestra encendida. */
  isDestination: boolean;
  className: string;
}

export function ProcessStation({
  step,
  position,
  isDestination,
  className,
}: ProcessStationProperties) {
  return (
    <li
      className={`group relative grid grid-cols-[4rem_minmax(0,1fr)] items-start gap-gutter-lg scroll-driven:animate-station-rise scroll-driven:[animation-timeline:view()] scroll-driven:[animation-range:entry_0%_cover_24%] lg:flex lg:flex-col lg:items-center lg:px-3 lg:scroll-driven:[animation-timeline:--process] ${className}`}
      style={{ "--step-color": step.color } as CSSProperties}
    >
      {/* En pantallas angostas las etapas se unen con una línea vertical. */}
      <span
        aria-hidden="true"
        className="absolute top-16 -bottom-8 left-8 w-px bg-linear-to-b from-(--step-color) to-(--step-color)/10 group-last:hidden lg:hidden"
      />
      <div
        className={`relative grid size-16 shrink-0 place-items-center rounded-full border border-(--step-color) shadow-[0_0_32px] shadow-(color:--step-color)/40 transition-[scale] duration-300 group-hover:scale-110 motion-reduce:transition-none ${isDestination ? "bg-(--step-color) text-night" : "bg-surface text-(--step-color)"}`}
      >
        <span
          aria-hidden="true"
          className="absolute -inset-2 animate-satellite rounded-full border border-dashed border-(--step-color)/50 motion-reduce:animate-none"
        />
        <MaterialSymbol name={step.symbol} className="text-[1.75rem]!" />
      </div>
      <article className="flex w-full flex-col gap-gutter-sm rounded-xl border border-on-brand/10 bg-linear-to-b from-surface-card/90 to-surface-alt/70 p-gutter-lg transition-[translate,border-color] duration-300 group-hover:-translate-y-1.5 group-hover:border-(--step-color)/70 motion-reduce:transition-none lg:flex-1 lg:items-center lg:text-center">
        <span
          aria-hidden="true"
          className="font-condensed text-6xl leading-none font-semibold text-transparent [-webkit-text-stroke:1.5px_var(--step-color)]"
        >
          {String(position).padStart(2, "0")}
        </span>
        <h3 className="font-condensed text-2xl leading-tight font-semibold text-balance text-on-surface uppercase">
          {step.title}
        </h3>
        <p className="font-body text-body-sm text-pretty text-on-dark">
          {step.description}
        </p>
      </article>
    </li>
  );
}
