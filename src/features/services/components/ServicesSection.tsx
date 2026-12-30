import { useRef } from "react";
import { SECTION_ANCHORS } from "../../../common/constants";
import { buildServiceAnchor } from "../../../common/lib";
import { SERVICES } from "../constants/services";
import { useServiceSelection } from "../hooks/use-service-selection";
import { CarouselControls } from "./CarouselControls";
import { ServiceCarousel } from "./ServiceCarousel";
import { ServiceDetailStack } from "./ServiceDetailStack";
import { ShowcaseBackground } from "./ShowcaseBackground";

const SERVICE_ANCHORS = SERVICES.map((service) => buildServiceAnchor(service.identifier));

/* Medidas de las tarjetas del carrusel según el ancho de pantalla. */
const CARD_SIZE_CLASSES = [
  "[--card-width:9rem] [--card-height:15rem] [--card-gap:0.75rem]",
  "sm:[--card-width:11rem] sm:[--card-height:18rem] sm:[--card-gap:1.25rem]",
  "lg:[--card-width:9rem] lg:[--card-gap:1rem]",
  "xl:[--card-width:12rem] xl:[--card-height:20rem] xl:[--card-gap:1.25rem]",
  "min-[100rem]:[--card-width:15rem] min-[100rem]:[--card-height:24rem]",
].join(" ");

export function ServicesSection() {
  const { visits, position, activeIndex, select, showNext, showPrevious } = useServiceSelection(SERVICE_ANCHORS, SECTION_ANCHORS.services);
  const detailReference = useRef<HTMLDivElement>(null);

  /* La tarjeta pulsada desaparece del carrusel: el foco pasa a su detalle. */
  function selectFromCard(index: number) {
    select(index);
    detailReference.current?.focus({ preventScroll: true });
  }

  return (
    <section
      id={SECTION_ANCHORS.services}
      className={`relative isolate -mt-16 flex min-h-[max(40rem,calc(100svh-5rem))] scroll-mt-20 items-center overflow-hidden ${CARD_SIZE_CLASSES}`}
    >
      {/* Destinos de la órbita de la portada: llevan a la sección y eligen el servicio. */}
      {SERVICE_ANCHORS.map((anchor) => (
        <span key={anchor} id={anchor} className="absolute top-0 scroll-mt-20" />
      ))}
      <ShowcaseBackground services={SERVICES} visits={visits} />
      <div className="relative grid w-full grid-cols-1 gap-10 px-gutter-xl py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pl-[max(2rem,calc((100%-72rem)/2+2rem))]">
        <ServiceDetailStack services={SERVICES} activeIndex={activeIndex} containerReference={detailReference} />
        <div className="flex min-w-0 flex-col gap-gutter-lg">
          <ServiceCarousel services={SERVICES} position={position} onSelect={selectFromCard} />
          <CarouselControls position={activeIndex + 1} total={SERVICES.length} onPrevious={showPrevious} onNext={showNext} />
        </div>
      </div>
    </section>
  );
}
