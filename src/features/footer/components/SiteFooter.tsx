import { BrandMark } from "../../../common/components";
import { COMPANY } from "../../../common/constants";
import { FOOTER_CONTENT } from "../constants/footer-content";
import { LEGAL_DOCUMENTS } from "../constants/legal-documents";

const CURRENT_YEAR = new Date().getFullYear();

/* La navegación ya está arriba: aquí solo van la marca, los documentos y los derechos. */
export function SiteFooter() {
  return (
    <footer className="border-t border-on-brand/10 bg-night">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-gutter-lg px-gutter-xl py-gutter-xl text-center font-body text-body-sm lg:flex-row lg:justify-between lg:text-left">
        <BrandMark size="compact" />
        <ul aria-label={FOOTER_CONTENT.documentsLabel} className="flex flex-wrap justify-center gap-x-8 gap-y-gutter-sm text-on-dark">
          {LEGAL_DOCUMENTS.map(({ title, address }) => (
            <li key={title}>
              {address ? (
                <a href={address} className="py-1 transition-colors hover:text-accent-light">
                  {title}
                </a>
              ) : (
                title
              )}
            </li>
          ))}
        </ul>
        <p className="text-on-surface-variant">
          © {CURRENT_YEAR} {COMPANY.name}. {FOOTER_CONTENT.rights}
        </p>
      </div>
    </footer>
  );
}
