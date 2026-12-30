import type { ReactNode } from "react";
import { DisplayHeading, SectionContainer } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { CONTACT_CONTENT } from "../constants/contact-content";
import { useContactForm } from "../hooks/use-contact-form";
import type { ContactMessageSender } from "../types/contact-message";
import type { ContactSubject } from "../types/contact-subject";
import { ContactLetter } from "./ContactLetter";

interface ContactSectionProperties {
  messageSender: ContactMessageSender;
  subjects: readonly ContactSubject[];
  /** Aviso y aceptación que acompañan al formulario donde se piden los datos. */
  consent: ReactNode;
}

export function ContactSection({
  messageSender,
  subjects,
  consent,
}: ContactSectionProperties) {
  const { status, submitContactForm, startNewMessage } =
    useContactForm(messageSender);

  return (
    <SectionContainer
      anchor={SECTION_ANCHORS.contact}
      tone="grid"
      layoutClassName="flex flex-col gap-12"
    >
      <div className="flex flex-col items-center gap-10">
        <DisplayHeading
          eyebrow={CONTACT_CONTENT.eyebrow}
          title={CONTACT_CONTENT.title}
          highlight={CONTACT_CONTENT.highlight}
        />
        <p className="max-w-xl text-center font-body text-body-lg text-pretty text-on-dark">
          {CONTACT_CONTENT.description}
        </p>
      </div>
      <ContactLetter
        subjects={subjects}
        consent={consent}
        status={status}
        onSubmit={submitContactForm}
        onRestart={startNewMessage}
      />
    </SectionContainer>
  );
}
