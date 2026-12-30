import { buildServiceAnchor } from "../common/lib";
import { AboutSection } from "../features/about";
import { BlogSection } from "../features/blog";
import { ChannelsSection } from "../features/channels";
import {
  ContactSection,
  createSupabaseContactMessageSender,
} from "../features/contact";
import { SiteFooter } from "../features/footer";
import { HeroSection } from "../features/hero";
import {
  findLegalDocument,
  FormConsent,
  LEGAL_DOCUMENTS,
  LegalPage,
} from "../features/legal";
import { NavigationBar } from "../features/navigation";
import { ProcessSection } from "../features/process";
import { SERVICES, ServicesSection } from "../features/services";

/* Raíz de composición: el único lugar que elige implementaciones y conecta unas features con otras. */
const contactMessageSender = createSupabaseContactMessageSender();
const contactSubjects = [
  ...SERVICES.map((service) => ({
    label: service.contactSubject,
    symbol: service.symbol,
  })),
  { label: "Otro", symbol: "more_horiz" },
];
const heroHighlights = SERVICES.map((service) => ({
  identifier: service.identifier,
  label: service.shortTitle,
  symbol: service.symbol,
  anchor: buildServiceAnchor(service.identifier),
}));
const footerDocumentLinks = LEGAL_DOCUMENTS.map((legalDocument) => ({
  label: legalDocument.title,
  address: legalDocument.path,
}));
/* Sin enrutador: cada documento legal es una ruta propia; cualquier otra muestra la página principal. */
const requestedDocument = findLegalDocument(window.location.pathname);

export function Application() {
  if (requestedDocument) {
    return (
      <div className="flex min-h-screen flex-col">
        <LegalPage legalDocument={requestedDocument} />
        <SiteFooter documentLinks={footerDocumentLinks} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <NavigationBar />
      <main className="flex-1">
        <HeroSection highlights={heroHighlights} />
        <ServicesSection />
        <AboutSection />
        <ProcessSection />
        <ChannelsSection />
        <BlogSection />
        <ContactSection
          messageSender={contactMessageSender}
          subjects={contactSubjects}
          consent={<FormConsent />}
        />
      </main>
      <SiteFooter documentLinks={footerDocumentLinks} />
    </div>
  );
}
