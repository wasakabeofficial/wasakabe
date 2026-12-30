import { SECTION_ANCHORS } from "../../../common/constants";
import { NAVIGATION_LINKS } from "../constants/navigation-links";

interface NavigationLinkListProperties {
  className: string;
  onNavigate?: () => void;
}

export function NavigationLinkList({
  className,
  onNavigate,
}: NavigationLinkListProperties) {
  return (
    <ul className={className}>
      {NAVIGATION_LINKS.map((link) => (
        <li key={link.anchor}>
          <a
            href={`#${link.anchor}`}
            onClick={onNavigate}
            className={`block py-2 font-body text-body-sm transition-colors hover:text-accent-light ${link.anchor === SECTION_ANCHORS.home ? "font-semibold text-on-brand" : "text-on-dark"}`}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
