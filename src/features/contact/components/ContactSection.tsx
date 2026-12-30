import { SectionContainer, SectionHeading } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { CONTACT_CONTENT } from "../constants/contact-content";
import { useContactForm } from "../hooks/use-contact-form";
import type { ContactMessageSender } from "../types/contact-message";
import { ContactForm } from "./ContactForm";

interface ContactSectionProperties {
  messageSender: ContactMessageSender;
  subjectOptions: readonly string[];
}

export function ContactSection({ messageSender, subjectOptions }: ContactSectionProperties) {
  const { status, submitContactForm } = useContactForm(messageSender);

  return (
    <SectionContainer anchor={SECTION_ANCHORS.contact} tone="alternate" layoutClassName="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
      <div className="flex flex-col gap-gutter-md lg:col-span-5">
        <SectionHeading eyebrow={CONTACT_CONTENT.eyebrow} title={CONTACT_CONTENT.title} />
        <p className="font-body text-body-lg text-pretty text-on-surface-variant">{CONTACT_CONTENT.description}</p>
      </div>
      <div className="lg:col-span-7">
        <ContactForm subjectOptions={subjectOptions} status={status} onSubmit={submitContactForm} />
      </div>
    </SectionContainer>
  );
}
