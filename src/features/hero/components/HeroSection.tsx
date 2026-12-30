import { SECTION_ANCHORS } from "../../../common/constants";
import { CitySkyline } from "./CitySkyline";
import { ForegroundLights } from "./ForegroundLights";
import { HeroMessage } from "./HeroMessage";
import { NightSky } from "./NightSky";
import { PlanetScene } from "./PlanetScene";
import "./hero.css";

export function HeroSection() {
  return (
    <section
      id={SECTION_ANCHORS.home}
      className="relative scroll-mt-20 overflow-hidden bg-linear-to-b from-brand via-brand to-night pt-16 pb-36 lg:pt-24 lg:pb-44"
    >
      <NightSky />
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-gutter-xl lg:grid-cols-12">
        <HeroMessage />
        <PlanetScene />
      </div>
      <CitySkyline />
      <ForegroundLights />
    </section>
  );
}
