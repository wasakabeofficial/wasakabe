import { StarField } from "../../../common/components";

/* El mundo visto desde órbita: cielo profundo, nebulosa en los azules de la marca. */
export function SpaceBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-nebula" />
      <div className="absolute inset-[-20%] rotate-[-22deg] bg-galaxy-band blur-[20px]" />
      <StarField seed={53} quantity={240} />
    </div>
  );
}
