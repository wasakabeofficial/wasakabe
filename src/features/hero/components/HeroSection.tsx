import { SECTION_ANCHORS } from "../../../common/constants";
import type { HeroHighlight } from "../types/hero-highlight";
import { HeroMessage } from "./HeroMessage";
import { ServiceOrbit } from "./ServiceOrbit";
import { SpaceBackground } from "./SpaceBackground";

interface HeroSectionProperties {
  highlights: readonly HeroHighlight[];
}

/* Ocupa toda la pantalla. El texto se alinea con el resto del sitio y el mundo usa el espacio que sobra. */
export function HeroSection({ highlights }: HeroSectionProperties) {
  return (
    <section
      id={SECTION_ANCHORS.home}
      className="relative flex min-h-[calc(100svh-5rem)] scroll-mt-20 items-center overflow-hidden bg-linear-to-b from-[#050c14] via-night to-brand"
    >
      <SpaceBackground />
      <div className="relative grid w-full grid-cols-1 items-center gap-12 px-gutter-xl pt-10 pb-20 lg:grid-cols-2 lg:pl-[max(2rem,calc((100%-72rem)/2+2rem))] xl:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]">
        <HeroMessage />
        <ServiceOrbit highlights={highlights} />
      </div>
      {/* Apaga estrellas y órbitas antes del borde para que la siguiente sección continúe sin corte. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-brand to-transparent"
      />
    </section>
  );
}
