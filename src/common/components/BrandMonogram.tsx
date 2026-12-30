import { useId } from "react";
import {
  MONOGRAM_FACETS,
  MONOGRAM_VIEW_BOX,
  type FacetTone,
} from "../constants/brand-monogram";

const TONE_STOPS: Record<FacetTone, readonly string[]> = {
  steel: ["#ffffff", "#b9c7d2", "#8397a7", "#e4edf3", "#94a8b8"],
  face: ["#f4f8fb", "#a9bac7", "#ffffff", "#9db0bf", "#c6d3dd"],
  light: ["#ffffff", "#eef5fa", "#d5e2ec"],
  shade: ["#8ca0b0", "#566d7e", "#7d93a4"],
};

interface BrandMonogramProperties {
  className: string;
}

/* Monograma WK en metal cepillado, con biseles. */
export function BrandMonogram({ className }: BrandMonogramProperties) {
  /* Aparece en el encabezado y en el pie: cada copia necesita sus propios degradados. */
  const gradientPrefix = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg aria-hidden="true" viewBox={MONOGRAM_VIEW_BOX} className={className}>
      <defs>
        {Object.entries(TONE_STOPS).map(([tone, colors]) => (
          <linearGradient
            key={tone}
            id={`${gradientPrefix}-${tone}`}
            x1="0"
            y1="0"
            x2="0.65"
            y2="1"
          >
            {colors.map((color, position) => (
              <stop
                key={color}
                offset={position / (colors.length - 1)}
                stopColor={color}
              />
            ))}
          </linearGradient>
        ))}
      </defs>
      {MONOGRAM_FACETS.map((facet) => (
        <polygon
          key={facet.identifier}
          points={facet.points}
          fill={`url(#${gradientPrefix}-${facet.tone})`}
        />
      ))}
    </svg>
  );
}
