import { COMPANY } from "../../../common/constants";

export const LEGAL_OWNER = {
  brand: COMPANY.name,
  /* WASAKABE aún no es una sociedad: la ley pide nombrar a quien responde. Al constituirla, va su razón social. */
  holder: "Alan de Jesús Martínez Hernández",
  /* Cuando haya una dirección con calle y número, va aquí completa. */
  address: "Monterrey, Nuevo León, México",
  email: COMPANY.contactEmail,
  website: "wasakabe.vercel.app",
} as const;
