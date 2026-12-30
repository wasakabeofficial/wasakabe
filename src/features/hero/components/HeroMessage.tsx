import { ButtonLink } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { HERO_CONTENT } from "../constants/hero-content";

export function HeroMessage() {
  return (
    <div className="flex flex-col items-start gap-gutter-lg lg:col-span-7">
      <p className="inline-flex items-center rounded-full border border-accent-light/25 bg-night/70 px-3.5 py-1.5 font-label text-label-mono text-accent-light uppercase">
        {HERO_CONTENT.badge}
      </p>
      <h1 className="font-display text-display-lg-mobile text-balance text-on-brand md:text-display-lg">
        {HERO_CONTENT.titleStart} <span className="text-accent-light">{HERO_CONTENT.titleHighlight}</span>
      </h1>
      <p className="max-w-xl font-body text-body-lg text-pretty text-on-dark">{HERO_CONTENT.subtitle}</p>
      <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
        <ButtonLink destination={`#${SECTION_ANCHORS.contact}`}>{HERO_CONTENT.primaryAction}</ButtonLink>
        <ButtonLink destination={`#${SECTION_ANCHORS.services}`} variant="secondary">
          {HERO_CONTENT.secondaryAction}
        </ButtonLink>
      </div>
    </div>
  );
}
