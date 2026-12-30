/** Ancla compartida: cada icono de la órbita de la portada lleva a la tarjeta de su servicio. */
export function buildServiceAnchor(serviceIdentifier: string): string {
  return `servicio-${serviceIdentifier}`;
}
