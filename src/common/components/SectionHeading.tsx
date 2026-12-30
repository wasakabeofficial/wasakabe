interface SectionHeadingProperties {
  eyebrow: string;
  title: string;
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProperties) {
  return (
    <header className="flex max-w-2xl flex-col gap-gutter-sm">
      <p className="font-label text-label-mono text-primary uppercase">{eyebrow}</p>
      <h2 className="font-headline text-headline-lg-mobile text-balance text-on-surface md:text-headline-lg">{title}</h2>
    </header>
  );
}
