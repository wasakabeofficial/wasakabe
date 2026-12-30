export type FacetTone = "steel" | "face" | "light" | "shade";

export interface MonogramFacet {
  identifier: string;
  tone: FacetTone;
  points: string;
}

/* Trazo vectorial del monograma de public/images/logo.png. Se dibuja en este orden. */
export const MONOGRAM_VIEW_BOX = "20 13 628 659";

export const MONOGRAM_FACETS: readonly MonogramFacet[] = [
  {
    identifier: "silhouette",
    tone: "steel",
    points:
      "28,175 123,128 123,350 182,240 244,372 244,66 333,21 423,66 423,318 548,130 640,175 505,340 640,503 548,550 423,372 423,618 333,664 245,616 166,400 120,549 30,502",
  },
  {
    identifier: "shield-left",
    tone: "shade",
    points: "244,66 333,21 333,664 245,616",
  },
  {
    identifier: "shield-right",
    tone: "face",
    points: "333,21 423,66 423,618 333,664",
  },
  { identifier: "stroke-top", tone: "light", points: "28,175 123,128 90,180" },
  {
    identifier: "stroke-side",
    tone: "shade",
    points: "90,180 123,128 123,350 90,412",
  },
  {
    identifier: "stroke-bottom",
    tone: "shade",
    points: "30,502 112,498 120,549",
  },
  {
    identifier: "middle-peak",
    tone: "light",
    points: "182,240 166,283 247,433 247,390",
  },
  {
    identifier: "upper-arm-top",
    tone: "light",
    points: "548,130 640,175 548,180",
  },
  {
    identifier: "upper-arm-edge",
    tone: "light",
    points: "640,175 505,340 482,324 596,180",
  },
  {
    identifier: "lower-arm-edge",
    tone: "light",
    points: "505,340 640,503 604,499 486,357",
  },
  {
    identifier: "lower-arm-bottom",
    tone: "shade",
    points: "640,503 548,550 548,497",
  },
];
