import type { LegalDocument } from "../types/legal-document";

/* Al publicar un documento basta con darle `address`: su nombre se vuelve un enlace. */
export const LEGAL_DOCUMENTS: readonly LegalDocument[] = [{ title: "Aviso de Privacidad" }, { title: "Términos y Condiciones" }];
