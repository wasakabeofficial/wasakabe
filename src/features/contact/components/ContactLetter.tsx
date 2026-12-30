import type { ReactNode, SubmitEvent } from "react";
import { MaterialSymbol } from "../../../common/components";
import { COMPANY } from "../../../common/constants";
import {
  CONTACT_CONTENT,
  CONTACT_STATUS_MESSAGES,
} from "../constants/contact-content";
import type { ContactFormStatus } from "../hooks/use-contact-form";
import type { ContactSubject } from "../types/contact-subject";
import { LetterBlank } from "./LetterBlank";
import { PostageStamp } from "./PostageStamp";
import { SentNotice } from "./SentNotice";
import { SubjectPicker } from "./SubjectPicker";

interface ContactLetterProperties {
  subjects: readonly ContactSubject[];
  consent: ReactNode;
  status: ContactFormStatus;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
  onRestart: () => void;
}

const SENTENCE_CLASSES =
  "flex flex-wrap items-baseline gap-x-3 gap-y-gutter-md font-condensed text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-semibold";

/* El formulario es una carta: se completan los espacios, se elige el tema y se envía. */
export function ContactLetter({
  subjects,
  consent,
  status,
  onSubmit,
  onRestart,
}: ContactLetterProperties) {
  const isSent = status === "sent";

  return (
    <div className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-xl bg-paper text-brand shadow-[0_40px_90px] shadow-black/50">
      <div aria-hidden="true" className="h-3 bg-airmail" />
      {/* Fuera de la carta, para que también se anuncie cuando la carta queda cubierta. */}
      <p role="status" className="sr-only">
        {CONTACT_STATUS_MESSAGES[status]}
      </p>
      <div className="relative">
        <form
          onSubmit={onSubmit}
          inert={isSent}
          className="flex flex-col gap-gutter-xl p-gutter-lg sm:p-12"
        >
          <div className="-mb-gutter-md flex items-start justify-between gap-gutter-lg">
            <p className="font-label text-label-mono uppercase">
              {CONTACT_CONTENT.recipient}
            </p>
            <PostageStamp />
          </div>

          <div className={SENTENCE_CLASSES}>
            <span>{CONTACT_CONTENT.greeting}</span>
            <LetterBlank
              name="senderName"
              aria-label="Nombre"
              placeholder="tu nombre"
              autoComplete="name"
              maxLength={120}
            />
            <span>{CONTACT_CONTENT.companyConnector}</span>
            <LetterBlank
              name="companyName"
              aria-label="Empresa"
              placeholder="tu empresa"
              autoComplete="organization"
              maxLength={160}
            />
          </div>

          <SubjectPicker
            legend={CONTACT_CONTENT.subjectLegend}
            subjects={subjects}
          />

          {/* Papel rayado: las líneas acompañan al texto cuando se desplaza. */}
          <textarea
            name="body"
            aria-label="Mensaje"
            required
            maxLength={4000}
            rows={3}
            placeholder="Cuéntanos sobre tu proyecto, objetivos y tiempos estimados."
            className="w-full resize-y bg-[repeating-linear-gradient(transparent_0_39px,rgb(17_40_56/0.18)_39px_40px)] bg-local font-body text-body-lg leading-10 text-brand placeholder:text-brand/45 focus:outline-2 focus:outline-offset-8 focus:outline-brand/40"
          />

          <div className={SENTENCE_CLASSES}>
            <span>{CONTACT_CONTENT.replyRequest}</span>
            <LetterBlank
              name="emailAddress"
              type="email"
              aria-label="Correo"
              placeholder="nombre@empresa.com"
              autoComplete="email"
              maxLength={254}
            />
          </div>

          <div className="border-t border-brand/15 pt-gutter-xl font-body text-body-sm">
            {consent}
          </div>

          <div className="flex flex-col gap-gutter-lg sm:flex-row sm:items-center sm:justify-between">
            <p className="font-body text-body-sm">
              {CONTACT_CONTENT.emailAlternative}{" "}
              <a
                href={`mailto:${COMPANY.contactEmail}`}
                className="inline-block font-semibold wrap-anywhere underline underline-offset-4"
              >
                {COMPANY.contactEmail}
              </a>
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-gutter-md rounded-full bg-brand px-8 py-4 font-body text-label-lg text-on-brand transition-colors hover:bg-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-60"
            >
              {status === "sending"
                ? CONTACT_STATUS_MESSAGES.sending
                : CONTACT_CONTENT.submitLabel}
              <MaterialSymbol
                name="send"
                className="text-title-md! transition-transform group-hover:translate-x-1 group-hover:-rotate-12"
              />
            </button>
          </div>

          {status === "failed" && (
            <p
              aria-hidden="true"
              className="font-body text-body-sm font-semibold text-red-700"
            >
              {CONTACT_STATUS_MESSAGES.failed}
            </p>
          )}
        </form>
        {isSent && (
          <SentNotice
            message={CONTACT_STATUS_MESSAGES.sent}
            restartLabel={CONTACT_CONTENT.restartLabel}
            onRestart={onRestart}
          />
        )}
      </div>
      <div aria-hidden="true" className="h-3 bg-airmail" />
    </div>
  );
}
