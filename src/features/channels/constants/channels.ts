export const CHANNELS_CONTENT = {
  eyebrow: "Canal",
  title: "Estamos",
  highlight: "al aire.",
  action: "Ver canal",
} as const;

export type ChannelIdentifier =
  "youtube" | "facebook" | "instagram" | "linkedin";

export interface Channel {
  identifier: ChannelIdentifier;
  name: string;
  description: string;
  address: string;
  /** Color de la red, para su señal y su resplandor. */
  color: string;
}

export const CHANNELS: readonly Channel[] = [
  {
    identifier: "youtube",
    name: "YouTube",
    description: "Tutoriales y demos",
    address: "https://youtube.com/channel/UCv9eharpOAlv4u0CEIxlSqA",
    color: "#ff1f3d",
  },
  {
    identifier: "facebook",
    name: "Facebook",
    description: "Comunidad y noticias",
    address: "https://facebook.com/61580855264467",
    color: "#1877f2",
  },
  {
    identifier: "instagram",
    name: "Instagram",
    description: "Detrás de cámaras",
    address: "https://instagram.com/wasakabeofficial",
    color: "#e1306c",
  },
  {
    identifier: "linkedin",
    name: "LinkedIn",
    description: "Actualizaciones B2B",
    address: "https://linkedin.com/company/wasakabeofficial",
    color: "#0a7bd6",
  },
];
