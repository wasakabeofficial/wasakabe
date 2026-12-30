import { buildServiceAnchor } from "../common/lib";
import { AboutSection } from "../features/about";
import { BlogSection } from "../features/blog";
import { ChannelsSection } from "../features/channels";
import { ContactSection, createSupabaseContactMessageSender } from "../features/contact";
import { SiteFooter } from "../features/footer";
import { HeroSection } from "../features/hero";
import { NavigationBar } from "../features/navigation";
import { ProcessSection } from "../features/process";
import { SERVICES, ServicesSection } from "../features/services";

/* Raíz de composición: el único lugar que elige implementaciones y conecta unas features con otras. */
const contactMessageSender = createSupabaseContactMessageSender();
const contactSubjects = [
  ...SERVICES.map((service) => ({ label: service.contactSubject, symbol: service.symbol })),
  { label: "Otro", symbol: "more_horiz" },
];
const heroHighlights = SERVICES.map((service) => ({
  identifier: service.identifier,
  label: service.shortTitle,
  symbol: service.symbol,
  anchor: buildServiceAnchor(service.identifier),
}));

export function Application() {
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
        <ContactSection messageSender={contactMessageSender} subjects={contactSubjects} />
      </main>
      <SiteFooter />
    </div>
  );
}
