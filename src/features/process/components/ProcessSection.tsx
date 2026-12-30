import { DisplayHeading, SectionContainer } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { PROCESS_CONTENT, PROCESS_STEPS } from "../constants/process-steps";
import { FlightPath } from "./FlightPath";
import { ProcessStation } from "./ProcessStation";

/* En escritorio las cuatro etapas suben como un despegue y aparecen en orden al bajar la página. */
const CLIMB_CLASSES = [
  "lg:mt-48 lg:scroll-driven:[animation-range:cover_2%_cover_12%]",
  "lg:mt-32 lg:scroll-driven:[animation-range:cover_5%_cover_15%]",
  "lg:mt-16 lg:scroll-driven:[animation-range:cover_8%_cover_18%]",
  "lg:scroll-driven:[animation-range:cover_11%_cover_21%]",
];

const STEP_COLORS = PROCESS_STEPS.map((step) => step.color);

export function ProcessSection() {
  return (
    <SectionContainer
      anchor={SECTION_ANCHORS.process}
      tone="grid"
      layoutClassName="flex flex-col gap-16"
    >
      <DisplayHeading {...PROCESS_CONTENT} />
      <div className="relative isolate [view-timeline:--process_block]">
        {/* Resplandor en el destino. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-8 -z-10 size-112 rounded-full bg-radial from-warm-light/14 to-transparent to-70%"
        />
        <FlightPath colors={STEP_COLORS} />
        <ol className="relative flex flex-col gap-8 lg:grid lg:grid-cols-4 lg:items-start lg:gap-0">
          {PROCESS_STEPS.map((step, index) => (
            <ProcessStation
              key={step.title}
              step={step}
              position={index + 1}
              isDestination={index === PROCESS_STEPS.length - 1}
              className={CLIMB_CLASSES[index]}
            />
          ))}
        </ol>
      </div>
    </SectionContainer>
  );
}
