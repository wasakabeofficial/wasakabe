import { MaterialSymbol } from "../../../common/components";

interface SentNoticeProperties {
  message: string;
  restartLabel: string;
  onRestart: () => void;
}

/* Cubre la carta cuando ya salió: el avión de papel cruza y queda el acuse. */
export function SentNotice({
  message,
  restartLabel,
  onRestart,
}: SentNoticeProperties) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-gutter-lg bg-paper px-gutter-xl text-center">
      <span
        aria-hidden="true"
        className="animate-plane-flight text-brand motion-reduce:animate-none"
      >
        <MaterialSymbol name="send" className="text-[5rem]!" />
      </span>
      <p className="max-w-md font-condensed text-3xl leading-snug font-semibold text-balance">
        {message}
      </p>
      <button
        type="button"
        onClick={onRestart}
        autoFocus
        className="cursor-pointer rounded-full border border-brand px-6 py-3 font-body text-label-lg transition-colors hover:bg-brand hover:text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {restartLabel}
      </button>
    </div>
  );
}
