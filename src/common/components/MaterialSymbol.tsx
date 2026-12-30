interface MaterialSymbolProperties {
  name: string;
  className?: string;
}

/** Icono decorativo de la fuente Material Symbols que carga index.html. */
export function MaterialSymbol({ name, className = "" }: MaterialSymbolProperties) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  );
}
