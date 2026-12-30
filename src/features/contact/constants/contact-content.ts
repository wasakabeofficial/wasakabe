import { COMPANY } from "../../../common/constants";
import type { ContactFormStatus } from "../hooks/use-contact-form";

export const CONTACT_CONTENT = {
  eyebrow: "Contacto",
  title: "¿Tu empresa tiene",
  highlight: "un proyecto?",
  description: "Cuéntanos qué necesitas y te respondemos a la brevedad.",
  recipient: `Para: ${COMPANY.name}`,
  greeting: "Hola, soy",
  companyConnector: "de",
  subjectLegend: "Quiero hablar sobre",
  replyRequest: "Respóndanme a",
  emailAlternative: "También puedes escribirnos a",
  submitLabel: "Enviar mensaje",
  restartLabel: "Escribir otro mensaje",
} as const;

/* "Recibimos tu mensaje" solo se dice cuando Supabase ya lo guardó. */
export const CONTACT_STATUS_MESSAGES: Record<ContactFormStatus, string> = {
  idle: "",
  sending: "Enviando…",
  sent: "¡Gracias! Recibimos tu mensaje y te responderemos pronto.",
  failed: `No pudimos enviar tu mensaje. Escríbenos a ${COMPANY.contactEmail}.`,
};
