import type { ReactNode } from "react";

export interface ShowcaseSlide {
  identifier: string;
  /** Fotografía del fondo y de la tarjeta. */
  image: string;
  /** Nombre corto que se lee en la tarjeta. */
  cardTitle: string;
  /** Nombre completo, para lectores de pantalla. */
  title: string;
  /** Lo que se muestra al lado cuando está elegido. */
  detail: ReactNode;
}
