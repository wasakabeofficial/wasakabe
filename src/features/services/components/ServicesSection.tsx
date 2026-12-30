import { Showcase } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { buildServiceAnchor } from "../../../common/lib";
import { SERVICES } from "../constants/services";
import { SHOWCASE_CONTENT } from "../constants/showcase-content";
import { useServiceSelection } from "../hooks/use-service-selection";
import { ServiceDetail } from "./ServiceDetail";

const SERVICE_ANCHORS = SERVICES.map((service) =>
  buildServiceAnchor(service.identifier),
);

const SERVICE_SLIDES = SERVICES.map((service) => ({
  identifier: service.identifier,
  image: service.image,
  cardTitle: service.shortTitle,
  title: service.title,
  detail: <ServiceDetail service={service} />,
}));

export function ServicesSection() {
  const selection = useServiceSelection(
    SERVICE_ANCHORS,
    SECTION_ANCHORS.services,
  );

  return (
    <Showcase
      anchor={SECTION_ANCHORS.services}
      heading={SHOWCASE_CONTENT.title}
      slides={SERVICE_SLIDES}
      selection={selection}
      previousLabel={SHOWCASE_CONTENT.previousLabel}
      nextLabel={SHOWCASE_CONTENT.nextLabel}
      tone="brand"
      className="-mt-16"
    >
      {/* Destinos de la órbita de la portada: llevan a la sección y eligen el servicio. */}
      {SERVICE_ANCHORS.map((anchor) => (
        <span
          key={anchor}
          id={anchor}
          className="absolute top-0 scroll-mt-20"
        />
      ))}
    </Showcase>
  );
}
