export interface LegalSection {
  heading: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  /** Párrafos que van después de la lista. */
  closing?: readonly string[];
  link?: { label: string; address: string };
}

export interface LegalDocument {
  title: string;
  path: string;
  /** Fecha en formato AAAA-MM-DD. */
  updatedOn: string;
  introduction: string;
  sections: readonly LegalSection[];
}
