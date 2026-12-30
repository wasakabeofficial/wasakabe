import { SKYLINE_LAYERS } from "../constants/city-skyline";

export function CitySkyline() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-10 left-0 h-36 overflow-hidden">
      {SKYLINE_LAYERS.map((layer) => (
        <svg key={layer.identifier} viewBox="0 0 1440 160" preserveAspectRatio="none" fill="none" className={`absolute inset-0 size-full ${layer.className}`}>
          <path d={layer.outline} className="fill-night" />
          {layer.windows.map((skylineWindow) => (
            <rect
              key={`${skylineWindow.left}-${skylineWindow.top}`}
              x={skylineWindow.left}
              y={skylineWindow.top}
              width={layer.windowSize.width}
              height={layer.windowSize.height}
              opacity={skylineWindow.opacity}
              className={skylineWindow.isWarm ? "fill-warm-light" : "fill-accent-light"}
            />
          ))}
        </svg>
      ))}
    </div>
  );
}
