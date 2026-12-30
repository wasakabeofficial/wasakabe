import { ButtonLink } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { HERO_CONTENT } from "../constants/hero-content";

export function HeroMessage() {
  return (
    <div className="relative z-10 flex flex-col items-start gap-gutter-lg">
      <p className="inline-flex items-center rounded-full border border-accent-light/25 bg-night/70 px-3.5 py-1.5 font-label text-label-mono text-accent-light uppercase">
        {HERO_CONTENT.badge}
      </p>
      <h1 className="font-display text-display-lg-mobile text-balance text-on-brand md:text-display-lg 2xl:text-[3.75rem] 2xl:leading-17">
        {HERO_CONTENT.titleStart}{" "}
        <span className="text-accent-light">{HERO_CONTENT.titleHighlight}</span>
      </h1>
      <p className="max-w-xl font-body text-body-lg text-pretty text-on-dark 2xl:max-w-2xl 2xl:text-xl 2xl:leading-8">
        {HERO_CONTENT.subtitle}
      </p>
      <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
        <ButtonLink destination={`#${SECTION_ANCHORS.contact}`}>
          {HERO_CONTENT.primaryAction}
        </ButtonLink>
        <ButtonLink
          destination={`#${SECTION_ANCHORS.services}`}
          variant="secondary"
        >
          {HERO_CONTENT.secondaryAction}
        </ButtonLink>
      </div>
    </div>
  );
}
