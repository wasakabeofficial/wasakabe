import type { Article } from "../types/article";

export const BLOG_CONTENT = {
  heading: "Blog · Ideas y reflexiones",
  action: "Leer artículo",
  status: "Próximamente",
  previousLabel: "Artículo anterior",
  nextLabel: "Siguiente artículo",
} as const;

/* Se muestran mientras Supabase no responda con artículos publicados. Son los mismos que carga el script SQL. */
export const FALLBACK_ARTICLES: readonly Article[] = [
  {
    identifier: "arquitectura-hexagonal-proyectos-pequenos",
    category: "Arquitectura",
    title: "Arquitectura hexagonal en proyectos pequeños: ¿vale la pena?",
    summary:
      "Analizamos cuándo aislar el dominio agiliza el mantenimiento y cuándo conviene una estructura más directa.",
    image: "/images/blog/hexagonal-architecture.jpg",
    link: null,
  },
  {
    identifier: "agentes-ia-en-produccion",
    category: "Inteligencia artificial",
    title: "Agentes de IA en producción: lo que nadie te dice hasta que se cae",
    summary:
      "Observabilidad, límites de latencia y respaldos deterministas para operar flujos autónomos con confiabilidad.",
    image: "/images/blog/ai-agents.jpg",
    link: null,
  },
  {
    identifier: "sistema-bien-disenado-buena-mezcla",
    category: "Ingeniería y audio",
    title: "Lo que un sistema bien diseñado y una buena mezcla tienen en común",
    summary:
      "Separación de capas, balance de señales y claridad estructural: principios compartidos entre código y sonido.",
    image: "/images/blog/audio-mixing.jpg",
    link: null,
  },
];
