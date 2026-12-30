import type { FormEvent } from "react";
import { MaterialSymbol, SurfaceCard } from "../../../common/components";
import { CONTACT_CONTENT, CONTACT_STATUS_MESSAGES } from "../constants/contact-content";
import type { ContactFormStatus } from "../hooks/use-contact-form";
import { FormField } from "./FormField";

interface ContactFormProperties {
  subjectOptions: readonly string[];
  status: ContactFormStatus;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

const CONTROL_CLASSES =
  "w-full rounded-base border border-outline bg-surface-alt px-gutter-md py-3 font-body text-body-md text-on-surface transition-colors placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary-tint focus:outline-none";

export function ContactForm({ subjectOptions, status, onSubmit }: ContactFormProperties) {
  return (
    <SurfaceCard className="rounded-xl p-gutter-xl">
      <form onSubmit={onSubmit} className="flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2">
          <FormField label="Nombre">
            <input name="senderName" required autoComplete="name" placeholder="Tu nombre" className={CONTROL_CLASSES} />
          </FormField>
          <FormField label="Empresa">
            <input name="companyName" required autoComplete="organization" placeholder="Nombre de tu empresa" className={CONTROL_CLASSES} />
          </FormField>
          <FormField label="Correo">
            <span className="relative flex items-center">
              <MaterialSymbol name="mail" className="pointer-events-none absolute left-3.5 text-title-md text-primary" />
              <input
                name="emailAddress"
                type="email"
                required
                autoComplete="email"
                placeholder="nombre@empresa.com"
                className={`${CONTROL_CLASSES} pl-11`}
              />
            </span>
          </FormField>
          <FormField label="Asunto">
            <select name="subject" className={CONTROL_CLASSES}>
              {subjectOptions.map((subjectOption) => (
                <option key={subjectOption}>{subjectOption}</option>
              ))}
            </select>
          </FormField>
        </div>
        <FormField label="Mensaje">
          <textarea name="body" required rows={4} placeholder="Cuéntanos sobre tu proyecto, objetivos y tiempos estimados." className={CONTROL_CLASSES} />
        </FormField>
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center gap-gutter-sm rounded-full bg-accent-light px-gutter-lg py-3.5 font-body text-label-lg text-on-accent-light transition-colors hover:bg-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
          >
            <MaterialSymbol name="send" className="text-title-md" />
            {CONTACT_CONTENT.submitLabel}
          </button>
          <p role="status" className="max-w-xs font-body text-body-sm font-semibold text-primary">
            {CONTACT_STATUS_MESSAGES[status]}
          </p>
        </div>
      </form>
    </SurfaceCard>
  );
}
