import type { LegalDocument } from "../types/legal-document";
import { LEGAL_OWNER } from "./legal-owner";
import { LEGAL_VERSION } from "./legal-version";

const { brand, holder, address, email, website } = LEGAL_OWNER;

/* Contenido mínimo: artículos 15, 28 a 36 de la LFPDPPP (DOF 20-03-2025). Si cambian los datos que se
   recaban, los proveedores, el uso de cookies o la forma jurídica de la empresa, este aviso cambia. */
export const PRIVACY_NOTICE: LegalDocument = {
  title: "Aviso de Privacidad",
  path: "/aviso-de-privacidad",
  updatedOn: LEGAL_VERSION,
  introduction: `En ${brand} cuidamos la información que nos confían nuestros clientes, prospectos y visitantes. Este aviso se emite en cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (la «Ley») y explica qué datos personales tratamos, para qué, con quién los compartimos y cómo puede usted ejercer sus derechos.`,
  sections: [
    {
      heading: "Identidad y domicilio del responsable",
      paragraphs: [
        `${brand}, cuyo titular es ${holder} («${brand}» o «nosotros»), con domicilio en ${address}, es responsable del tratamiento de sus datos personales.`,
        `Sitio web: ${website}. Contacto en materia de datos personales: ${email}.`,
      ],
    },
    {
      heading: "A quién aplica",
      paragraphs: [
        "A quienes visitan el sitio, nos escriben por el formulario, por correo o por nuestras redes, solicitan una cotización o contratan nuestros servicios, y a las personas de contacto de nuestros clientes y proveedores.",
      ],
    },
    {
      heading: "Datos personales que tratamos",
      paragraphs: ["Según su relación con nosotros, podemos tratar:"],
      items: [
        "Datos de identificación y contacto: nombre, empresa, cargo, correo electrónico y teléfono.",
        "Datos de su solicitud: el tema, el mensaje y la información o los documentos que decida compartirnos.",
        "Si contrata nuestros servicios: datos fiscales y de facturación (RFC, razón social, domicilio y régimen fiscal) y datos del proyecto y de quienes participan en él.",
        "Datos de pago necesarios para cobrar o reembolsar, como las referencias y los datos bancarios de la operación.",
        "La constancia de su aceptación: la versión de este aviso y de los Términos, y la fecha y hora en que envió el formulario.",
        "Datos técnicos de la conexión, como la dirección IP y el tipo de navegador, que registran los proveedores que hacen funcionar el sitio.",
      ],
      closing: [
        "No solicitamos datos personales sensibles y le pedimos no incluirlos en sus mensajes. Si un servicio llegara a requerirlos, antes le pediremos su consentimiento expreso y por escrito.",
      ],
    },
    {
      heading: "Finalidades necesarias",
      paragraphs: ["Tratamos sus datos para:"],
      items: [
        "Responder consultas y preparar cotizaciones o propuestas.",
        "Formalizar, administrar y cumplir la relación con clientes y proveedores.",
        "Prestar los servicios contratados, darles soporte y seguimiento.",
        "Facturar, cobrar y cumplir obligaciones fiscales, contables y legales.",
        "Proteger el sitio y nuestros sistemas, prevenir abusos y atender requerimientos de autoridad.",
        "Conservar constancia de su consentimiento y de la aceptación de los Términos.",
        "Reconocer, ejercer o defender derechos.",
      ],
      closing: [
        "No tomamos decisiones automatizadas que le produzcan efectos jurídicos.",
      ],
    },
    {
      heading: "Finalidades secundarias",
      paragraphs: [
        "De forma adicional, y salvo que usted se oponga, podremos usar sus datos de contacto para:",
      ],
      items: [
        "Enviarle información sobre nuestros servicios, novedades, contenidos o eventos.",
        "Aplicar encuestas de satisfacción y hacer análisis internos para mejorar.",
      ],
      closing: [
        `Estas finalidades no son necesarias para atenderle. Puede negarse desde ahora o en cualquier momento escribiendo a ${email}; su negativa no afectará los servicios que solicite. Cada comunicación comercial le permitirá pedir su baja.`,
      ],
    },
    {
      heading: "Consentimiento",
      paragraphs: [
        "Al marcar la casilla de aceptación del formulario, o al proporcionarnos sus datos por otro medio teniendo este aviso a su disposición, usted consiente el tratamiento aquí descrito. Cuando la Ley exija consentimiento expreso, se lo pediremos. Puede revocarlo en cualquier momento, sin efectos retroactivos.",
      ],
    },
    {
      heading: "Veracidad y datos de terceros",
      paragraphs: [
        "Usted declara que los datos que nos entrega son verdaderos. Si nos comparte datos de otras personas, declara contar con su autorización y haberles dado a conocer este aviso.",
      ],
    },
    {
      heading: "Datos que tratamos por cuenta de nuestros clientes",
      paragraphs: [
        "Al prestar servicios de desarrollo, datos, nube, ciberseguridad, monitoreo, administración o producción podemos acceder a datos personales de nuestros clientes o de sus usuarios. En esos casos actuamos como persona encargada: los tratamos solo conforme a las instrucciones del cliente y al contrato, y guardamos confidencialidad. El cliente es el responsable ante las personas titulares, y a él deben dirigirse las solicitudes sobre esos datos.",
      ],
    },
    {
      heading: "Proveedores que nos apoyan",
      paragraphs: [
        "Compartimos datos, solo en lo necesario, con proveedores que los tratan por nuestra cuenta:",
      ],
      items: [
        "Supabase: base de datos donde se guardan los mensajes del formulario.",
        "Vercel: alojamiento y entrega del sitio.",
        "Google: correo electrónico con el que atendemos solicitudes.",
        "En su caso, proveedores de almacenamiento, facturación, contabilidad, pagos y otras herramientas necesarias para prestar los servicios.",
      ],
      closing: [
        "Además, su navegador descarga las tipografías del sitio desde Google Fonts, por lo que Google recibe su dirección IP y datos técnicos conforme a su propia política de privacidad. Algunos de estos proveedores operan fuera de México.",
      ],
    },
    {
      heading: "Transferencias",
      paragraphs: [
        "No vendemos sus datos ni los transferimos a terceros para sus propios fines. Podremos transferirlos sin su consentimiento en los casos del artículo 36 de la Ley; por ejemplo, cuando lo prevea una ley o lo exija una autoridad competente, cuando sea necesario para cumplir la relación jurídica con usted o para ejercer o defender un derecho en un proceso judicial.",
        `Si la operación de ${brand} pasa a una sociedad que se constituya o que adquiera el negocio, sus datos podrán transferirse a ella para las mismas finalidades y con las mismas obligaciones. Al proporcionarnos sus datos acepta esta transferencia; si no la acepta, indíquelo escribiendo a ${email}.`,
      ],
    },
    {
      heading: "Sus derechos ARCO",
      paragraphs: [
        `Usted o su representante pueden solicitar en cualquier momento el acceso, la rectificación, la cancelación o la oposición respecto de sus datos, escribiendo a ${email} con:`,
      ],
      items: [
        "Su nombre y un domicilio u otro medio para recibir la respuesta.",
        "Los documentos que acrediten su identidad y, en su caso, la identidad y representación de quien actúe por usted.",
        "La descripción clara de los datos de que se trata (no es necesaria en una solicitud de acceso).",
        "El derecho que quiere ejercer o lo que solicita.",
        "En una rectificación, los cambios a realizar y la documentación que los sustente.",
        "Cualquier otro elemento que ayude a localizar sus datos.",
      ],
      closing: [
        `La persona designada en materia de datos personales de ${brand} atiende estas solicitudes. Le comunicaremos la respuesta en un máximo de 20 días hábiles y, si procede, la haremos efectiva dentro de los 15 días hábiles siguientes. Cada plazo puede ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen.`,
        "El acceso se entrega como documento electrónico enviado a su correo. El trámite es gratuito; solo podrán cobrarse costos de reproducción, copias o envío.",
      ],
    },
    {
      heading: "Cuándo una solicitud puede no proceder",
      paragraphs: [
        "Conforme a la Ley, podremos negar total o parcialmente una solicitud, explicando el motivo, cuando:",
      ],
      items: [
        "No se acredite la identidad o la representación.",
        "Los datos no estén en nuestra posesión.",
        "Se lesionen derechos de terceros.",
        "Exista un impedimento legal o una resolución de autoridad.",
        "La rectificación, cancelación u oposición ya se haya realizado.",
      ],
      closing: [
        "La cancelación implica primero un periodo de bloqueo y después la supresión. No procede mientras debamos conservar los datos, por ejemplo, para cumplir un contrato o una obligación legal.",
      ],
    },
    {
      heading: "Limitar el uso o revocar el consentimiento",
      paragraphs: [
        `Escriba a ${email} indicando qué uso desea limitar o que revoca su consentimiento; le confirmaremos por el mismo medio. La revocación no alcanza los tratamientos que debamos mantener por ley o por un contrato vigente.`,
      ],
    },
    {
      heading: "Conservación",
      paragraphs: [
        "Conservamos sus datos mientras sean necesarios para las finalidades descritas y, después, durante los plazos que exijan las leyes fiscales, mercantiles y civiles o los necesarios para atender posibles responsabilidades. Concluidos esos plazos, se eliminan.",
      ],
    },
    {
      heading: "Seguridad",
      paragraphs: [
        "Aplicamos medidas administrativas, técnicas y físicas para proteger sus datos: la información viaja cifrada (HTTPS), el acceso es restringido y desde el sitio los mensajes solo pueden enviarse, no consultarse. Quienes intervienen en el tratamiento deben guardar confidencialidad.",
        "Ningún sistema es infalible. Si ocurriera una vulneración que afecte de forma significativa sus derechos patrimoniales o morales, se lo informaremos de inmediato.",
      ],
    },
    {
      heading: "Cookies y tecnologías de rastreo",
      paragraphs: [
        "Este sitio no instala cookies ni usa herramientas de analítica o publicidad. Si llegáramos a utilizarlas, actualizaremos este aviso y le pediremos su consentimiento cuando corresponda.",
      ],
    },
    {
      heading: "Menores de edad",
      paragraphs: [
        "Nuestros servicios y el formulario se dirigen a personas mayores de edad. Si detectamos datos de un menor enviados sin autorización de quien ejerza la patria potestad o la tutela, los eliminaremos.",
      ],
    },
    {
      heading: "Sitios y redes de terceros",
      paragraphs: [
        "El sitio enlaza a redes y plataformas de terceros. Los datos que comparta en ellas se rigen por sus propios avisos de privacidad.",
      ],
    },
    {
      heading: "Autoridad",
      paragraphs: [
        "Si considera que su derecho a la protección de datos no fue atendido, puede acudir a la Secretaría Anticorrupción y Buen Gobierno dentro de los 15 días hábiles siguientes a nuestra respuesta o, si no la recibe, una vez vencido el plazo para darla.",
      ],
    },
    {
      heading: "Cambios a este aviso",
      paragraphs: [
        "Publicaremos cualquier cambio en esta misma página, con su fecha de actualización. Si agregamos finalidades que requieran consentimiento, se lo pediremos de nuevo.",
      ],
    },
  ],
};
