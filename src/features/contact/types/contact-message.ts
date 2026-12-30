export interface ContactMessage {
  senderName: string;
  companyName: string;
  emailAddress: string;
  subject: string;
  body: string;
  /** Versión de los documentos legales que la persona aceptó al enviar. */
  consentVersion: string;
}

/** El formulario depende de este contrato y no de cómo se entrega el mensaje. */
export interface ContactMessageSender {
  send: (message: ContactMessage) => Promise<void>;
}
