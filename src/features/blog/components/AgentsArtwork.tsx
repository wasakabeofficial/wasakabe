/* Agentes en producción: la red trabajando y el monitor que avisa cuando algo se cae. */
export function AgentsArtwork() {
  const helpers = [
    [70, 40],
    [70, 130],
    [330, 40],
    [330, 130],
  ];

  return (
    <>
      <path d="M70 40 200 85 330 40M70 130 200 85 330 130" className="animate-orbit-flow stroke-(--accent-color)/60 [stroke-dasharray:6_8] motion-reduce:animate-none" strokeWidth="2" />
      {helpers.map(([horizontal, vertical]) => (
        <circle key={`${horizontal}-${vertical}`} cx={horizontal} cy={vertical} r="15" className="fill-night stroke-(--accent-color)" strokeWidth="2.5" />
      ))}
      <rect x="165" y="55" width="70" height="60" rx="18" className="fill-(--accent-color)" />
      <circle cx="187" cy="83" r="6" className="fill-night" />
      <circle cx="213" cy="83" r="6" className="fill-night" />
      <path d="M200 55V36" className="stroke-(--accent-color)" strokeWidth="3" />
      <circle cx="200" cy="30" r="6" className="fill-(--accent-color)" />
      <path
        d="M16 196H122l12-20 14 38 12-30 10 12H236l12-44 16 78 12-34H384"
        className="stroke-(--accent-color)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="248" cy="152" r="7" className="origin-center animate-ping fill-warm-light [transform-box:fill-box] motion-reduce:animate-none" />
      <circle cx="248" cy="152" r="7" className="fill-warm-light" />
    </>
  );
}
