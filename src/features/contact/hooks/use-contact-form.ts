import { useState, type FormEvent } from "react";
import type { ContactMessage, ContactMessageSender } from "../types/contact-message";

export type ContactFormStatus = "idle" | "sent" | "failed";

function readContactMessage(form: HTMLFormElement): ContactMessage {
  const formData = new FormData(form);
  const readField = (fieldName: keyof ContactMessage) => String(formData.get(fieldName) ?? "").trim();

  return {
    senderName: readField("senderName"),
    companyName: readField("companyName"),
    emailAddress: readField("emailAddress"),
    subject: readField("subject"),
    body: readField("body"),
  };
}

export function useContactForm(messageSender: ContactMessageSender) {
  const [status, setStatus] = useState<ContactFormStatus>("idle");

  async function submitContactForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await messageSender.send(readContactMessage(event.currentTarget));
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return { status, submitContactForm };
}
