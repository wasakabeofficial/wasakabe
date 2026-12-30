import { useEffect } from "react";
import { BrandMark } from "../../../common/components";
import { COMPANY } from "../../../common/constants";
import type { LegalDocument } from "../types/legal-document";
import { LegalSectionBlock } from "./LegalSectionBlock";

/* La versión es una fecha sin hora: se lee en UTC para que no retroceda un día en México. */
const DATE_FORMAT = new Intl.DateTimeFormat("es-MX", {
  dateStyle: "long",
  timeZone: "UTC",
});

interface LegalPageProperties {
  legalDocument: LegalDocument;
}

export function LegalPage({ legalDocument }: LegalPageProperties) {
  const { title, updatedOn, introduction, sections } = legalDocument;

  useEffect(() => {
    document.title = `${title} · ${COMPANY.name}`;
  }, [title]);

  return (
    <>
      <header className="border-b border-on-brand/10 bg-brand">
        <div className="mx-auto flex h-20 max-w-3xl items-center justify-between gap-gutter-md px-gutter-lg">
          <a
            href="/"
            aria-label={`${COMPANY.name}, inicio`}
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
          >
            <BrandMark size="compact" />
          </a>
          <a
            href="/"
            className="py-2 font-body text-body-sm text-on-dark transition-colors hover:text-accent-light"
          >
            Volver al inicio
          </a>
        </div>
      </header>
      <main className="flex-1 bg-surface">
        <article className="mx-auto flex max-w-3xl flex-col gap-gutter-xl px-gutter-lg py-16 font-body text-body-md leading-7 text-on-dark">
          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-condensed text-4xl leading-tight font-semibold text-on-surface sm:text-5xl">
              {title}
            </h1>
            <p className="font-label text-label-mono text-on-surface-variant uppercase">
              Última actualización: {DATE_FORMAT.format(new Date(updatedOn))}
            </p>
            <p>{introduction}</p>
          </div>
          {sections.map((section, index) => (
            <LegalSectionBlock
              key={section.heading}
              position={index + 1}
              section={section}
            />
          ))}
        </article>
      </main>
    </>
  );
}
