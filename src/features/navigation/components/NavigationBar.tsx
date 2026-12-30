import { useState } from "react";
import {
  BrandMark,
  ButtonLink,
  MaterialSymbol,
} from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { NavigationLinkList } from "./NavigationLinkList";

const MOBILE_MENU_IDENTIFIER = "menu-movil";

export function NavigationBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-on-brand/10 bg-brand/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-gutter-md px-gutter-md sm:px-gutter-xl">
        <a
          href={`#${SECTION_ANCHORS.home}`}
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-light"
        >
          <BrandMark />
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <NavigationLinkList className="flex items-center gap-gutter-lg" />
        </nav>

        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md">
          <ButtonLink
            destination={`#${SECTION_ANCHORS.contact}`}
            className="hidden py-2.5 sm:inline-flex"
          >
            Contáctanos
          </ButtonLink>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-base text-2xl text-on-brand lg:hidden"
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_IDENTIFIER}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
          >
            <MaterialSymbol name={isMenuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id={MOBILE_MENU_IDENTIFIER}
          aria-label="Menú móvil"
          className="border-t border-outline px-gutter-lg py-gutter-md lg:hidden"
        >
          <NavigationLinkList
            className="flex flex-col"
            onNavigate={closeMenu}
          />
          <a
            href={`#${SECTION_ANCHORS.contact}`}
            onClick={closeMenu}
            className="block py-2 text-body-sm font-semibold text-accent-light"
          >
            Contáctanos
          </a>
        </nav>
      )}
    </header>
  );
}
