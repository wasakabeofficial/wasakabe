import { useState, type SubmitEvent } from "react";
import type {
  ContactMessage,
  ContactMessageSender,
} from "../types/contact-message";

export type ContactFormStatus = "idle" | "sending" | "sent" | "failed";

function readContactMessage(form: HTMLFormElement): ContactMessage {
  const formData = new FormData(form);
  const readField = (fieldName: string) =>
    String(formData.get(fieldName) ?? "").trim();

  return {
    senderName: readField("senderName"),
    companyName: readField("companyName"),
    emailAddress: readField("emailAddress"),
    subject: readField("subject"),
    body: readField("body"),
    consentVersion: readField("consent"),
  };
}

export function useContactForm(messageSender: ContactMessageSender) {
  const [status, setStatus] = useState<ContactFormStatus>("idle");

  async function submitContactForm(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await messageSender.send(readContactMessage(form));
      form.reset();
      setStatus("sent");
    } catch (failure) {
      console.error("Contacto: no se pudo enviar el mensaje.", failure);
      setStatus("failed");
    }
  }

  return {
    status,
    submitContactForm,
    startNewMessage: () => setStatus("idle"),
  };
}
