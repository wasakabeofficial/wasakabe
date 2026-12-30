import type { Service } from "../types/service";

export const SERVICES: readonly Service[] = [
  {
    identifier: "digital-development",
    title: "Desarrollo digital",
    shortTitle: "Desarrollo digital",
    contactSubject: "Desarrollo digital",
    description:
      "Software a la medida, páginas web, tiendas en línea, aplicaciones móviles y sistemas de gestión (ERP, CRM, punto de venta).",
    symbol: "code",
    image: "/images/services/digital-development.jpg",
  },
  {
    identifier: "intelligence-data-cloud",
    title: "Inteligencia artificial, datos y nube",
    shortTitle: "IA, datos y nube",
    contactSubject: "IA, datos y nube",
    description:
      "Automatización con IA, tableros de indicadores y servicios en la nube.",
    symbol: "hub",
    image: "/images/services/intelligence-data-cloud.jpg",
  },
  {
    identifier: "cybersecurity",
    title: "Ciberseguridad y monitoreo",
    shortTitle: "Ciberseguridad",
    contactSubject: "Ciberseguridad",
    description:
      "Monitoreo de infraestructura, escaneo de seguridad y hardening.",
    symbol: "shield_lock",
    image: "/images/services/cybersecurity.jpg",
  },
  {
    identifier: "creative-production",
    title: "Creatividad y producción",
    shortTitle: "Creatividad",
    contactSubject: "Creatividad y producción",
    description:
      "Dirección creativa, producción audiovisual, identidad de marca y fotografía de producto y eventos.",
    symbol: "movie",
    image: "/images/services/creative-production.jpg",
  },
  {
    identifier: "consulting-training",
    title: "Consultoría y capacitación",
    shortTitle: "Consultoría",
    contactSubject: "Consultoría y capacitación",
    description:
      "Estrategia de negocio, mejora de procesos, gestión de proyectos y formación de equipos.",
    symbol: "school",
    image: "/images/services/consulting-training.jpg",
  },
  {
    identifier: "administration-operation",
    title: "Administración y operación",
    shortTitle: "Administración",
    contactSubject: "Administración y operación",
    description:
      "Finanzas, contabilidad e impuestos, recursos humanos, legal y protección de datos, compras, inventarios y logística.",
    symbol: "business_center",
    image: "/images/services/administration-operation.jpg",
  },
];
