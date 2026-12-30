export const BLOG_CONTENT = {
  eyebrow: "Blog",
  title: "Ideas y",
  highlight: "reflexiones.",
  status: "Próximamente",
} as const;

export type ArticleIdentifier = "hexagonal" | "agents" | "mix";

export interface Article {
  identifier: ArticleIdentifier;
  /** Color de la ilustración y los detalles de su tarjeta. */
  color: string;
  category: string;
  title: string;
  summary: string;
}

/* El primero es el destacado de la portada. */
export const ARTICLES: readonly Article[] = [
  {
    identifier: "hexagonal",
    color: "#7cc4e8",
    category: "Arquitectura",
    title: "Arquitectura hexagonal en proyectos pequeños: ¿vale la pena?",
    summary: "Analizamos cuándo aislar el dominio agiliza el mantenimiento y cuándo conviene una estructura más directa.",
  },
  {
    identifier: "agents",
    color: "#7fe0c8",
    category: "Inteligencia artificial",
    title: "Agentes de IA en producción: lo que nadie te dice hasta que se cae",
    summary: "Observabilidad, límites de latencia y respaldos deterministas para operar flujos autónomos con confiabilidad.",
  },
  {
    identifier: "mix",
    color: "#f4d9a0",
    category: "Ingeniería y audio",
    title: "Lo que un sistema bien diseñado y una buena mezcla tienen en común",
    summary: "Separación de capas, balance de señales y claridad estructural: principios compartidos entre código y sonido.",
  },
];
