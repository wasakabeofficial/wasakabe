import { LEGAL_DOCUMENTS } from "../constants/legal-documents";
import type { LegalDocument } from "../types/legal-document";

export function findLegalDocument(pathname: string): LegalDocument | undefined {
  const path = pathname.replace(/\/+$/, "");

  return LEGAL_DOCUMENTS.find((legalDocument) => legalDocument.path === path);
}
