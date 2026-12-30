/** Lo que el hero necesita saber de cada servicio; quien compone la página se lo entrega. */
export interface HeroHighlight {
  identifier: string;
  label: string;
  symbol: string;
  /** Ancla de la página a la que lleva su icono. */
  anchor: string;
}
