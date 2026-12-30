export function NightSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="hero-stars absolute inset-0 opacity-90" />
      <div className="hero-moonbeams absolute inset-0" />
      <div className="absolute -top-12 right-10 size-72 rounded-full bg-warm-light/20 blur-3xl lg:right-24" />
      <div className="absolute top-3 right-6 size-10 rounded-full bg-warm-light opacity-90 shadow-2xl blur-[1px] sm:top-8 sm:right-20 sm:size-14 lg:right-36" />
      <div className="absolute top-0 right-2 size-16 rounded-full bg-warm-light/25 blur-xl sm:top-4 sm:right-16 sm:size-24 lg:right-32" />
      <div className="hero-vignette absolute inset-0" />
    </div>
  );
}
