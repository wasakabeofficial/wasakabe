export interface Article {
  identifier: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  /** Dirección del artículo completo; sin ella se anuncia como próximo. */
  link: string | null;
}
