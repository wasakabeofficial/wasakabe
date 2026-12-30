import { MaterialSymbol } from "../MaterialSymbol";

interface ShowcaseActionProperties {
  label: string;
  symbol: string;
  /** Sin dirección se muestra como aviso, no como enlace. */
  address?: string;
  accessibleLabel?: string;
}

/* Botón redondo y etiqueta que cierran el detalle de un escaparate. */
export function ShowcaseAction({
  label,
  symbol,
  address,
  accessibleLabel,
}: ShowcaseActionProperties) {
  const content = (
    <>
      <span className="grid size-12 place-items-center rounded-full bg-warm-light text-title-lg text-night transition-transform group-hover:scale-110">
        <MaterialSymbol name={symbol} />
      </span>
      <span className="rounded-full border border-on-brand/40 px-5 py-2.5 font-label text-label-mono text-on-brand uppercase transition-colors group-hover:border-warm-light group-hover:text-warm-light">
        {label}
      </span>
    </>
  );

  if (!address)
    return <p className="inline-flex items-center gap-gutter-md">{content}</p>;

  return (
    <a
      href={address}
      aria-label={accessibleLabel}
      className="group inline-flex items-center gap-gutter-md rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
    >
      {content}
    </a>
  );
}
