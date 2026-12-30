export interface Service {
  identifier: string;
  title: string;
  shortTitle: string;
  contactSubject: string;
  description: string;
  symbol: string;
  /** Fotografía del servicio, servida desde public/. */
  image: string;
}
