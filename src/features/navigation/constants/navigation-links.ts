import { SECTION_ANCHORS } from "../../../common/constants";

export const NAVIGATION_LINKS = [
  { label: "Inicio", anchor: SECTION_ANCHORS.home },
  { label: "Servicios", anchor: SECTION_ANCHORS.services },
  { label: "Nosotros", anchor: SECTION_ANCHORS.about },
  { label: "Proceso", anchor: SECTION_ANCHORS.process },
  { label: "Canal", anchor: SECTION_ANCHORS.channels },
  { label: "Blog", anchor: SECTION_ANCHORS.blog },
] as const;
