import { useState } from "react";
import { MaterialSymbol } from "../../../common/components";

/* Como en el diseño, solo cambia la etiqueta: todavía no hay textos en inglés. */
export function LanguageToggle() {
  const [languageCode, setLanguageCode] = useState<"ES" | "EN">("ES");

  return (
    <button
      type="button"
      aria-label="Cambiar idioma"
      onClick={() => setLanguageCode((currentCode) => (currentCode === "ES" ? "EN" : "ES"))}
      className="inline-flex cursor-pointer items-center gap-gutter-xs rounded-full border border-on-brand/20 bg-night/70 px-3 py-1.5 font-label text-label-sm text-on-brand uppercase transition-colors hover:border-accent-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
    >
      <MaterialSymbol name="language" className="text-body-md text-accent-light" />
      <span>{languageCode}</span>
    </button>
  );
}
