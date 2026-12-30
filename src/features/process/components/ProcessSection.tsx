import { SectionContainer, SectionHeading } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { PROCESS_STEPS } from "../constants/process-steps";
import { ProcessStepCard } from "./ProcessStepCard";

export function ProcessSection() {
  return (
    <SectionContainer anchor={SECTION_ANCHORS.process} tone="grid">
      <SectionHeading eyebrow="Proceso" title="Cómo trabajamos" />
      <ol className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map((step, index) => (
          <li key={step.title}>
            <ProcessStepCard position={index + 1} {...step} />
          </li>
        ))}
      </ol>
    </SectionContainer>
  );
}
