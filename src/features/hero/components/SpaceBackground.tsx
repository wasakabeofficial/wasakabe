import { StarField } from "../../../common/components";

/* El mundo visto desde órbita: cielo profundo, nebulosa en los azules de la marca. */
export function SpaceBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="space-nebula absolute inset-0" />
      <div className="space-galaxy-band absolute -inset-[20%]" />
      <StarField seed={53} quantity={240} />
    </div>
  );
}
