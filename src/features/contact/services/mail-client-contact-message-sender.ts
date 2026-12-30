import { buildMailClientAddress } from "../lib/build-mail-client-address";
import type { ContactMessageSender } from "../types/contact-message";

/** Sin servidor por ahora: abre el correo del visitante con el mensaje ya escrito. */
export function createMailClientContactMessageSender(recipient: string): ContactMessageSender {
  return {
    async send(message) {
      window.location.assign(buildMailClientAddress(recipient, message));
    },
  };
}
