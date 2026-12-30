/* Ingeniería y audio: el ecualizador de una mezcla balanceada. */
export function MixArtwork() {
  const levels = [46, 72, 108, 88, 136, 164, 122, 94, 146, 176, 130, 98, 118, 78, 56];

  return (
    <>
      {levels.map((level, index) => (
        <rect
          key={index}
          x={40 + index * 22}
          y={212 - level}
          width="12"
          height={level}
          rx="6"
          className={`origin-bottom animate-equalizer [transform-box:fill-box] motion-reduce:animate-none ${index % 2 === 0 ? "fill-(--accent-color)" : "fill-(--accent-color)/45"}`}
          style={{ animationDelay: `${index * -0.37}s` }}
        />
      ))}
      <path d="M24 226H376" className="stroke-(--accent-color)/40" strokeWidth="2" strokeLinecap="round" />
    </>
  );
}
