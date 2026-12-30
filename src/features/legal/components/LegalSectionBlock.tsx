import type { LegalSection } from "../types/legal-document";

interface LegalSectionBlockProperties {
  position: number;
  section: LegalSection;
}

export function LegalSectionBlock({
  position,
  section,
}: LegalSectionBlockProperties) {
  const { heading, paragraphs, items, closing, link } = section;

  return (
    <section className="flex flex-col gap-gutter-md border-t border-outline pt-gutter-xl">
      <h2 className="font-headline text-title-md font-semibold text-on-surface">
        {position}. {heading}
      </h2>
      {paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {items && (
        <ul className="flex list-disc flex-col gap-gutter-sm pl-5 marker:text-accent-light">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {closing?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {link && (
        <a
          href={link.address}
          className="self-start text-accent-light underline underline-offset-4"
        >
          {link.label}
        </a>
      )}
    </section>
  );
}
