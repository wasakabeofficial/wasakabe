import type { InputHTMLAttributes } from "react";

/* Un espacio en blanco dentro de la carta. Los límites de largo son los mismos que valida la base. */
export function LetterBlank({
  className = "",
  ...attributes
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...attributes}
      required
      className={`w-full min-w-0 border-b-2 border-dashed border-brand/35 bg-transparent px-1 pb-1 text-brand transition-colors placeholder:text-brand/40 user-invalid:border-red-700 focus:border-solid focus:border-brand focus:outline-none sm:w-auto sm:flex-1 ${className}`}
    />
  );
}
