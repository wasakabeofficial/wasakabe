import { COMPANY } from "../../../common/constants";
import type { ContactFormStatus } from "../hooks/use-contact-form";

export const CONTACT_CONTENT = {
  eyebrow: "Contacto",
  title: "¿Tu empresa tiene un proyecto?",
  description: "Cuéntanos qué necesitas y te respondemos a la brevedad.",
  submitLabel: "Enviar mensaje",
} as const;

/* No se afirma "recibimos tu mensaje": hasta que el visitante lo envía desde su correo, no llega nada. */
export const CONTACT_STATUS_MESSAGES: Record<ContactFormStatus, string> = {
  idle: "",
  sent: `Revisa tu aplicación de correo y envía el mensaje. Si no se abrió, escríbenos a ${COMPANY.contactEmail}.`,
  failed: `No pudimos abrir tu correo. Escríbenos a ${COMPANY.contactEmail}.`,
};
