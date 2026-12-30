import { BrandMark } from "../../../common/components";
import { COMPANY } from "../../../common/constants";
import { LEGAL_LINKS } from "../constants/legal-links";

const CURRENT_YEAR = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-on-brand/10 bg-night py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-gutter-lg px-gutter-xl md:flex-row md:items-center">
        <div className="flex flex-col gap-gutter-xs">
          <BrandMark size="compact" />
          <p className="font-label text-label-mono text-on-dark uppercase">{COMPANY.motto}</p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg font-body text-body-sm text-on-dark">
          {LEGAL_LINKS.map((link) => (
            <a key={link.anchor} href={`#${link.anchor}`} className="transition-colors hover:text-accent-light">
              {link.label}
            </a>
          ))}
          <span>
            © {CURRENT_YEAR} {COMPANY.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
