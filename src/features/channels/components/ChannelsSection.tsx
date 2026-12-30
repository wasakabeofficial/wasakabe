import { SectionContainer, SectionHeading } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { CHANNELS } from "../constants/channels";
import { ChannelCard } from "./ChannelCard";

export function ChannelsSection() {
  return (
    <SectionContainer anchor={SECTION_ANCHORS.channels} tone="alternate">
      <SectionHeading eyebrow="Canal" title="Síguenos" />
      <ul className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
        {CHANNELS.map((channel) => (
          <li key={channel.name}>
            <ChannelCard {...channel} />
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}
