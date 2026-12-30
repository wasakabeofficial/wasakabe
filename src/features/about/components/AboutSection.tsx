import { useState } from "react";
import { DisplayHeading, SectionContainer } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { ABOUT_CONTENT, CAPABILITY_GROUPS } from "../constants/about-content";
import { CapabilityDiagram } from "./CapabilityDiagram";
import { CapabilityItem } from "./CapabilityItem";

export function AboutSection() {
  const [highlightedTitle, setHighlightedTitle] = useState<string | null>(null);

  return (
    <SectionContainer
      anchor={SECTION_ANCHORS.about}
      tone="alternate"
      layoutClassName="flex flex-col gap-16 overflow-x-clip"
    >
      <DisplayHeading
        eyebrow={ABOUT_CONTENT.eyebrow}
        title={ABOUT_CONTENT.title}
        highlight={ABOUT_CONTENT.highlight}
      />
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <CapabilityDiagram
          groups={CAPABILITY_GROUPS}
          highlightedTitle={highlightedTitle}
          onHighlight={setHighlightedTitle}
        />
        <div className="flex flex-col items-start gap-gutter-lg">
          <p className="font-body text-body-lg text-pretty text-on-dark">
            {ABOUT_CONTENT.description}
          </p>
          <ul className="flex w-full flex-col gap-gutter-sm">
            {CAPABILITY_GROUPS.map((group) => (
              <CapabilityItem
                key={group.title}
                group={group}
                isHighlighted={highlightedTitle === group.title}
                onHighlight={setHighlightedTitle}
              />
            ))}
          </ul>
        </div>
      </div>
      <blockquote className="mx-auto max-w-3xl text-center font-title text-title-lg text-pretty text-on-surface md:text-headline-lg-mobile">
        <span
          aria-hidden="true"
          className="block font-condensed text-7xl leading-[0.7] text-warm-light"
        >
          “
        </span>
        {ABOUT_CONTENT.quote}
      </blockquote>
    </SectionContainer>
  );
}
