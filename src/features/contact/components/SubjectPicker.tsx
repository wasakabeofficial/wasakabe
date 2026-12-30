import { MaterialSymbol } from "../../../common/components";
import type { ContactSubject } from "../types/contact-subject";

interface SubjectPickerProperties {
  legend: string;
  subjects: readonly ContactSubject[];
}

/* El asunto se elige como quien marca casillas: un botón de opción por cada tema. */
export function SubjectPicker({ legend, subjects }: SubjectPickerProperties) {
  return (
    <fieldset className="flex flex-col gap-gutter-md">
      <legend className="float-left font-condensed text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-semibold">
        {legend}
      </legend>
      <div className="clear-left flex flex-wrap gap-gutter-sm">
        {subjects.map((subject, index) => (
          <label key={subject.label} className="cursor-pointer">
            <input
              type="radio"
              name="subject"
              value={subject.label}
              defaultChecked={index === 0}
              className="peer sr-only"
            />
            <span className="inline-flex items-center gap-gutter-sm rounded-full border border-brand/30 px-4 py-2 font-body text-label-lg text-brand transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-on-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand hover:border-brand">
              <MaterialSymbol
                name={subject.symbol}
                className="text-title-md!"
              />
              {subject.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
