/* Arquitectura hexagonal: el dominio al centro, sus puertos alrededor y los adaptadores por fuera. */
export function HexagonArtwork() {
  const ports = [
    [270, 120],
    [235, 180.6],
    [165, 180.6],
    [130, 120],
    [165, 59.4],
    [235, 59.4],
  ];

  return (
    <>
      <path
        d="M305 120 252.5 210.9H147.5L95 120 147.5 29.1H252.5Z"
        className="origin-center stroke-(--accent-color)/50 transition-transform duration-700 [stroke-dasharray:4_8] group-hover:rotate-60 motion-reduce:transition-none"
        strokeWidth="2"
      />
      <path d="M95 120H48M305 120H352" className="stroke-(--accent-color)/70" strokeWidth="2" />
      <rect x="22" y="107" width="26" height="26" rx="6" className="stroke-(--accent-color)" strokeWidth="2.5" />
      <rect x="352" y="107" width="26" height="26" rx="6" className="stroke-(--accent-color)" strokeWidth="2.5" />
      <path d="M270 120 235 180.6H165L130 120 165 59.4H235Z" className="fill-(--accent-color)/12 stroke-(--accent-color)" strokeWidth="2.5" />
      <path d="M236 120 218 151.2H182L164 120 182 88.8H218Z" className="fill-(--accent-color)" />
      {ports.map(([horizontal, vertical]) => (
        <circle key={`${horizontal}-${vertical}`} cx={horizontal} cy={vertical} r="6" className="fill-night stroke-(--accent-color)" strokeWidth="2.5" />
      ))}
    </>
  );
}
