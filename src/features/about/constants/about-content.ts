export const ABOUT_CONTENT = {
  eyebrow: "Nosotros",
  title: "Tres oficios.",
  highlight: "Una sola firma.",
  description:
    "WASAKABE es una empresa donde la tecnología, la creatividad y la estrategia trabajan en la misma mesa. Programamos, grabamos, diseñamos y ordenamos procesos para negocios de cualquier giro y tamaño.",
  quote: "La mejor solución no solo funciona, también se siente bien.",
} as const;

export interface CapabilityGroup {
  title: string;
  /** Principio corto que acompaña al nombre. */
  slogan: string;
  color: string;
  /** Lugar de su círculo en el diagrama. */
  place: "top" | "left" | "right";
  capabilities: readonly string[];
}

export const CAPABILITY_GROUPS: readonly CapabilityGroup[] = [
  {
    title: "Tecnología",
    slogan: "Que funcione.",
    color: "#7cc4e8",
    place: "top",
    capabilities: ["Software", "Web y móvil", "IA", "Nube", "Ciberseguridad"],
  },
  {
    title: "Creatividad",
    slogan: "Que se note.",
    color: "#f4d9a0",
    place: "left",
    capabilities: ["Video", "Fotografía", "Diseño", "Dirección"],
  },
  {
    title: "Negocio",
    slogan: "Que rinda.",
    color: "#7fe0c8",
    place: "right",
    capabilities: [
      "Estrategia",
      "Procesos",
      "Finanzas",
      "Recursos humanos",
      "Legal",
    ],
  },
];
