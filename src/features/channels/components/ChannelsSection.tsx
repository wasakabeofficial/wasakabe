import { DisplayHeading, SectionContainer } from "../../../common/components";
import { SECTION_ANCHORS } from "../../../common/constants";
import { useHighlightCycle } from "../../../common/hooks";
import { CHANNELS, CHANNELS_CONTENT } from "../constants/channels";
import { ChannelScreen } from "./ChannelScreen";
import { ChannelSelector } from "./ChannelSelector";

/* La barra de avance del control remoto (--animate-channel-progress) dura lo mismo. */
const CHANNEL_INTERVAL_MILLISECONDS = 5000;

export function ChannelsSection() {
  const { activeIndex, isPaused, activate, release } = useHighlightCycle(
    CHANNELS.length,
    CHANNEL_INTERVAL_MILLISECONDS,
  );

  return (
    <SectionContainer
      anchor={SECTION_ANCHORS.channels}
      tone="alternate"
      layoutClassName="flex flex-col gap-16"
    >
      <DisplayHeading
        eyebrow={CHANNELS_CONTENT.eyebrow}
        title={CHANNELS_CONTENT.title}
        highlight={CHANNELS_CONTENT.highlight}
      />
      {/* El zapeo automático se detiene mientras el visitante usa la pantalla; al tocar, hasta que salga de ella. */}
      <div
        className="mx-auto flex w-full max-w-4xl flex-col gap-gutter-xl"
        onPointerEnter={(event) =>
          event.pointerType === "mouse" && activate(activeIndex)
        }
        onPointerLeave={(event) => event.pointerType === "mouse" && release()}
        onFocus={() => activate(activeIndex)}
        onBlur={(event) =>
          !event.currentTarget.contains(event.relatedTarget) && release()
        }
      >
        <ChannelScreen channels={CHANNELS} activeIndex={activeIndex} />
        <ChannelSelector
          channels={CHANNELS}
          activeIndex={activeIndex}
          isPaused={isPaused}
          onSelect={activate}
        />
      </div>
    </SectionContainer>
  );
}
