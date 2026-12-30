import { requestSupabase } from "../../../common/services";
import type { ContactMessageSender } from "../types/contact-message";

/** Guarda el mensaje en la tabla contact_messages. No pide la fila de vuelta: nadie puede leerlas desde el sitio. */
export function createSupabaseContactMessageSender(): ContactMessageSender {
  return {
    async send(message) {
      await requestSupabase("contact_messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name: message.senderName,
          company: message.companyName,
          email: message.emailAddress,
          subject: message.subject,
          message: message.body,
          consent_version: message.consentVersion,
        }),
      });
    },
  };
}
