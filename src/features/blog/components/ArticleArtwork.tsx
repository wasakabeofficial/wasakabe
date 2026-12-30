import type { ComponentType } from "react";
import type { ArticleIdentifier } from "../constants/articles";
import { AgentsArtwork } from "./AgentsArtwork";
import { HexagonArtwork } from "./HexagonArtwork";
import { MixArtwork } from "./MixArtwork";

const ARTWORKS: Record<ArticleIdentifier, ComponentType> = {
  hexagonal: HexagonArtwork,
  agents: AgentsArtwork,
  mix: MixArtwork,
};

interface ArticleArtworkProperties {
  identifier: ArticleIdentifier;
}

export function ArticleArtwork({ identifier }: ArticleArtworkProperties) {
  const Artwork = ARTWORKS[identifier];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 240"
      fill="none"
      className="absolute inset-0 size-full px-gutter-lg pt-12 pb-gutter-md transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
    >
      <Artwork />
    </svg>
  );
}
