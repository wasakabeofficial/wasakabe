/* Bokeh en primer plano y fundido hacia la sección siguiente. */
export function ForegroundLights() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute bottom-14 left-16 size-12 rounded-full bg-warm-light/20 blur-xl" />
      <div className="absolute bottom-20 left-1/3 size-16 rounded-full bg-accent-light/15 blur-2xl" />
      <div className="absolute right-1/4 bottom-12 size-14 rounded-full bg-warm-light/20 blur-xl" />
      <div className="absolute right-0 bottom-0 left-0 h-28 bg-linear-to-b from-transparent to-surface" />
    </div>
  );
}
