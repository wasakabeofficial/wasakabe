import type { ReactNode } from "react";

interface ShowcaseDetailProperties {
  isActive: boolean;
  children: ReactNode;
}

export function ShowcaseDetail({
  isActive,
  children,
}: ShowcaseDetailProperties) {
  return (
    /* El detalle que sale se desvanece rápido y el nuevo entra después, para que los textos no se encimen. */
    <div
      className="flex translate-y-4 flex-col items-start gap-gutter-lg opacity-0 transition-[opacity,translate] duration-300 [grid-area:1/1] data-[active=true]:translate-y-0 data-[active=true]:opacity-100 data-[active=true]:delay-250 data-[active=true]:duration-700 data-[active=true]:ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none"
      data-active={isActive}
      inert={!isActive}
    >
      {children}
    </div>
  );
}
