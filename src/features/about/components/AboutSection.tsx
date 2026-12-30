import { SectionContainer, SectionHeading, SurfaceCard } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { ABOUT_CONTENT, CAPABILITY_GROUPS } from "../constants/about-content";
import { CapabilityGroupCard } from "./CapabilityGroupCard";

export function AboutSection() {
  return (
    <SectionContainer anchor={SECTION_ANCHORS.about} tone="alternate" layoutClassName="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
      <div className="flex flex-col gap-gutter-lg">
        <SectionHeading eyebrow={ABOUT_CONTENT.eyebrow} title={ABOUT_CONTENT.title} />
        <SurfaceCard className="rounded-lg p-gutter-lg">
          <blockquote className="font-title text-title-lg text-pretty text-primary">{ABOUT_CONTENT.quote}</blockquote>
        </SurfaceCard>
        <p className="font-body text-body-lg text-pretty text-on-surface-variant">{ABOUT_CONTENT.description}</p>
      </div>
      <div className="flex flex-col gap-gutter-lg">
        {CAPABILITY_GROUPS.map((group) => (
          <CapabilityGroupCard key={group.title} {...group} />
        ))}
      </div>
    </SectionContainer>
  );
}
