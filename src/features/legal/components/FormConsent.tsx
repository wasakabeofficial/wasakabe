import { LEGAL_OWNER } from "../constants/legal-owner";
import { LEGAL_VERSION } from "../constants/legal-version";
import { PRIVACY_NOTICE } from "../constants/privacy-notice";
import { TERMS_OF_USE } from "../constants/terms-of-use";

const LINK_CLASSES = "font-semibold underline underline-offset-4";

/* Lo que acompaña al formulario donde se piden los datos: el aviso simplificado (artículo 16,
   fracción II) y la casilla sin la que el navegador no deja enviar. */
export function FormConsent() {
  const { brand, holder, address, email } = LEGAL_OWNER;

  return (
    <div className="flex flex-col gap-gutter-md">
      <p className="text-brand/75">
        {brand} (titular: {holder}), con domicilio en {address}, usa su nombre,
        empresa, correo y mensaje, ninguno sensible, para atender su solicitud
        y, salvo que se oponga, informarle de sus servicios. Para limitar su uso
        o revocar su consentimiento escriba a {email}.
      </p>
      <label className="flex cursor-pointer items-start gap-3 py-1 font-semibold">
        <input
          type="checkbox"
          name="consent"
          value={LEGAL_VERSION}
          required
          className="size-5 shrink-0 cursor-pointer scheme-light accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
        <span>
          He leído y acepto el{" "}
          <a
            href={PRIVACY_NOTICE.path}
            target="_blank"
            rel="noreferrer"
            className={LINK_CLASSES}
          >
            Aviso de Privacidad
          </a>{" "}
          y los{" "}
          <a
            href={TERMS_OF_USE.path}
            target="_blank"
            rel="noreferrer"
            className={LINK_CLASSES}
          >
            Términos y Condiciones
          </a>
          .
        </span>
      </label>
    </div>
  );
}
