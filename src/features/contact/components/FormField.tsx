import type { ReactNode } from "react";

interface FormFieldProperties {
  label: string;
  children: ReactNode;
}

export function FormField({ label, children }: FormFieldProperties) {
  return (
    <label className="flex flex-col gap-gutter-xs">
      <span className="font-body text-body-sm font-semibold text-on-surface">{label}</span>
      {children}
    </label>
  );
}
