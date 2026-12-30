import type { ReactNode } from "react";
import type { ChannelIdentifier } from "../constants/channels";

/* Trazos simplificados de cada red sobre una cuadrícula de 24 x 24. */
const LOGO_SHAPES: Record<ChannelIdentifier, ReactNode> = {
  youtube: (
    <path
      fillRule="evenodd"
      d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.75 12 4.75 12 4.75s-6.8 0-8.5.45a2.8 2.8 0 0 0-2 2C1.05 8.9 1.05 12 1.05 12s0 3.1.45 4.8a2.8 2.8 0 0 0 2 2c1.7.45 8.5.45 8.5.45s6.8 0 8.5-.45a2.8 2.8 0 0 0 2-2c.45-1.7.45-4.8.45-4.8s0-3.1-.45-4.8zM9.75 15.2V8.8L15.4 12z"
    />
  ),
  facebook: (
    <path d="M13.6 21.9v-8.2h2.75l.42-3.2H13.6V8.45c0-.93.26-1.55 1.59-1.55h1.7V4.04a22.7 22.7 0 0 0-2.48-.13c-2.45 0-4.13 1.5-4.13 4.25v2.34H7.5v3.2h2.78v8.2z" />
  ),
  instagram: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle
        cx="12"
        cy="12"
        r="4.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="17.3" cy="6.7" r="1.25" />
    </>
  ),
  linkedin: (
    <>
      <circle cx="5.2" cy="5.2" r="2.2" />
      <path d="M3.3 9h3.8v12H3.3zM9.7 9h3.6v1.7c.5-.95 1.75-1.95 3.6-1.95 3.85 0 4.56 2.45 4.56 5.7V21h-3.8v-5.8c0-1.4-.02-3.2-1.95-3.2s-2.25 1.5-2.25 3.1V21H9.7z" />
    </>
  ),
};

interface ChannelLogoProperties {
  identifier: ChannelIdentifier;
  className: string;
}

export function ChannelLogo({ identifier, className }: ChannelLogoProperties) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      {LOGO_SHAPES[identifier]}
    </svg>
  );
}
