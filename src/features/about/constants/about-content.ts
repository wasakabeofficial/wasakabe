export const ABOUT_CONTENT = {
  eyebrow: "Nosotros",
  title: "Un solo aliado para tu negocio",
  quote: "“La mejor solución no solo funciona, también se siente bien.”",
  description:
    "En WASAKABE trabajamos con negocios de cualquier giro, desde pequeños negocios hasta grandes empresas. Entendemos cómo funciona cada uno y construimos una solución a su medida, combinando tecnología, creatividad y estrategia.",
} as const;

export const CAPABILITY_GROUPS = [
  { title: "Tecnología", symbol: "terminal", tone: "highlight", capabilities: ["Software", "Web y móvil", "IA", "Nube", "Ciberseguridad"] },
  { title: "Creatividad", symbol: "auto_awesome", tone: "neutral", capabilities: ["Video", "Fotografía", "Diseño", "Dirección"] },
  { title: "Negocio", symbol: "trending_up", tone: "neutral", capabilities: ["Estrategia", "Procesos", "Finanzas", "Recursos humanos", "Legal"] },
] as const;
