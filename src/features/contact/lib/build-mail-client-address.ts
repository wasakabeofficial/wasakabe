import type { ContactMessage } from "../types/contact-message";

export function buildMailClientAddress(recipient: string, message: ContactMessage): string {
  const subject = `${message.subject} — ${message.senderName}`;
  const body = [
    message.body,
    "",
    `Nombre: ${message.senderName}`,
    `Empresa: ${message.companyName || "Sin especificar"}`,
    `Correo: ${message.emailAddress}`,
  ].join("\n");

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
