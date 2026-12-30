import type { LegalDocument } from "../types/legal-document";
import { LEGAL_OWNER } from "./legal-owner";
import { LEGAL_VERSION } from "./legal-version";
import { PRIVACY_NOTICE } from "./privacy-notice";

const { brand, holder, address, email, website } = LEGAL_OWNER;

export const TERMS_OF_USE: LegalDocument = {
  title: "Términos y Condiciones",
  path: "/terminos-y-condiciones",
  updatedOn: LEGAL_VERSION,
  introduction: `Estos Términos y Condiciones regulan el acceso y el uso del sitio web de ${brand}. Léalos con atención: al navegar el sitio o enviarnos un mensaje, usted declara que los leyó y los acepta. Si no está de acuerdo, no utilice el sitio.`,
  sections: [
    {
      heading: "Identificación",
      paragraphs: [
        `${brand}, cuyo titular es ${holder}, con domicilio en ${address}, opera el sitio ${website}. Contacto: ${email}.`,
      ],
    },
    {
      heading: "Definiciones",
      items: [
        `${brand} o nosotros: la empresa que opera el sitio y presta los servicios.`,
        `Sitio: la página web ${website} y su contenido.`,
        "Usuario o usted: quien visita el sitio o nos contacta.",
        "Cliente: quien contrata un servicio mediante una propuesta o un contrato.",
      ],
    },
    {
      heading: "Capacidad y representación",
      paragraphs: [
        "Para enviarnos una solicitud debe ser mayor de edad. Si actúa en nombre de una empresa u organización, declara tener facultades para hacerlo.",
      ],
    },
    {
      heading: "Objeto del sitio",
      paragraphs: [
        "Presentar nuestros servicios de desarrollo digital; inteligencia artificial, datos y nube; ciberseguridad y monitoreo; creatividad y producción; consultoría y capacitación, y administración y operación; publicar contenidos, enlazar a nuestros canales y recibir solicitudes de contacto.",
      ],
    },
    {
      heading: "Información, cotizaciones y contratación",
      paragraphs: [
        "La información del sitio es general y no constituye una oferta vinculante. Enviar un mensaje no crea una relación contractual, de exclusividad, de sociedad ni de empleo.",
        "Cada servicio se acuerda por escrito en una propuesta, cotización o contrato que establece alcance, entregables, precio, impuestos, forma de pago, plazos, vigencia, garantías, cambios de alcance y cancelación. En caso de diferencia, ese documento prevalece sobre estos Términos.",
      ],
    },
    {
      heading: "Condiciones propias de algunos servicios",
      items: [
        "Ciberseguridad y monitoreo: las pruebas, revisiones o accesos solo se realizan con autorización escrita del cliente, quien garantiza tener derecho a concederla. Ninguna medida elimina por completo el riesgo de un incidente.",
        "Creatividad y producción: el cliente garantiza contar con los derechos del material que entregue y con las autorizaciones de imagen y voz de quienes aparezcan en él.",
        "Desarrollo, datos, inteligencia artificial y nube: los resultados dependen de la información, los accesos y los servicios de terceros que intervengan. Lo generado con inteligencia artificial debe revisarse antes de usarse.",
        "Consultoría y capacitación: las recomendaciones no garantizan un resultado de negocio determinado.",
      ],
    },
    {
      heading: "Uso permitido y conductas prohibidas",
      paragraphs: ["Usted se compromete a usar el sitio de buena fe y a no:"],
      items: [
        "Usarlo con fines ilícitos o que dañen a terceros.",
        "Dañarlo, sobrecargarlo o interferir en su funcionamiento.",
        "Escanearlo, probar sus vulnerabilidades o intentar acceder a sus sistemas o datos sin autorización escrita.",
        "Extraer su contenido o datos de forma automatizada.",
        "Introducir código malicioso.",
        "Enviar información falsa u ofensiva, publicidad no solicitada o datos de terceros sin su permiso.",
        "Suplantar a una persona u organización.",
      ],
      closing: [
        "Podremos bloquear el acceso y denunciar ante las autoridades las conductas que lo ameriten.",
      ],
    },
    {
      heading: "Información que usted nos envía",
      paragraphs: [
        "Usted es responsable de lo que envía y declara tener derecho a compartirlo. No incluya en el formulario secretos industriales ni información confidencial: para eso firmamos primero un acuerdo de confidencialidad.",
        "Las ideas o propuestas enviadas sin un acuerdo previo no generan obligación de pago ni impiden que desarrollemos proyectos similares, propios o de terceros, respetando sus derechos de propiedad intelectual.",
      ],
    },
    {
      heading: "Propiedad intelectual",
      paragraphs: [
        `Los textos, diseños, código, gráficos, fotografías, videos y demás contenidos del sitio pertenecen a ${brand} o se usan con autorización o licencia de sus titulares, y están protegidos por la Ley Federal del Derecho de Autor, la Ley Federal de Protección a la Propiedad Industrial y los tratados aplicables.`,
        "Puede consultarlos para uso personal o interno, pero no copiarlos, distribuirlos, modificarlos ni explotarlos sin permiso previo y por escrito.",
        `El nombre ${brand} y su logotipo son signos distintivos de la empresa. Las marcas de terceros pertenecen a sus dueños y su mención no implica afiliación ni respaldo.`,
        `La titularidad de los entregables desarrollados para un cliente se define en su contrato. Si considera que un contenido del sitio afecta sus derechos, escríbanos a ${email} y lo revisaremos.`,
      ],
    },
    {
      heading: "Confidencialidad con clientes",
      paragraphs: [
        "La confidencialidad de quienes contratan nuestros servicios está por encima de nuestra promoción:",
      ],
      items: [
        "No publicamos el nombre, la marca, capturas ni datos que identifiquen a un cliente o su proyecto sin su autorización expresa y por escrito.",
        "La información técnica, de infraestructura o de negocio a la que accedamos al prestar un servicio no se comparte ni se divulga sin consentimiento, salvo requerimiento legal.",
      ],
      closing: ["Cada contrato puede establecer obligaciones adicionales."],
    },
    {
      heading: "Contenidos informativos",
      paragraphs: [
        "Los artículos, videos y publicaciones tienen fines informativos y no sustituyen la asesoría legal, fiscal, financiera o técnica para un caso concreto. Aplicarlos es responsabilidad de quien lo haga.",
      ],
    },
    {
      heading: "Servicios y enlaces de terceros",
      paragraphs: [
        "El sitio depende de proveedores externos de alojamiento y datos, y enlaza a redes y plataformas de terceros. No controlamos su contenido, su disponibilidad ni sus prácticas, y su uso se rige por sus propias condiciones.",
      ],
    },
    {
      heading: "Disponibilidad y seguridad del sitio",
      paragraphs: [
        "El sitio se ofrece tal cual y según disponibilidad. Podemos modificarlo, suspenderlo o retirarlo sin previo aviso. No garantizamos que esté libre de errores, interrupciones o elementos dañinos; mantenga protegido su equipo.",
      ],
    },
    {
      heading: "Limitación de responsabilidad",
      paragraphs: [
        `En la máxima medida que permita la ley, ${brand} no responde por daños indirectos ni por pérdida de ganancias, datos u oportunidades derivados del uso o la imposibilidad de usar el sitio, ni por actos de terceros.`,
        "Nada en estos Términos excluye responsabilidades que por ley no puedan excluirse, como las derivadas de dolo, ni limita derechos irrenunciables de las personas consumidoras.",
      ],
    },
    {
      heading: "Indemnidad",
      paragraphs: [
        `Usted sacará en paz y a salvo a ${brand} de las reclamaciones, daños y gastos razonables que se originen por su incumplimiento de estos Términos o por vulnerar derechos de terceros.`,
      ],
    },
    {
      heading: "Caso fortuito y fuerza mayor",
      paragraphs: [
        "No respondemos por incumplimientos causados por hechos fuera de nuestro control razonable, como fallas de energía o de internet, ataques informáticos a pesar de medidas razonables, desastres naturales o actos de autoridad.",
      ],
    },
    {
      heading: "Datos personales",
      paragraphs: [
        "El tratamiento de sus datos personales se describe en nuestro aviso.",
      ],
      link: {
        label: "Leer el Aviso de Privacidad",
        address: PRIVACY_NOTICE.path,
      },
    },
    {
      heading: "Comunicaciones electrónicas",
      paragraphs: [
        "Usted acepta que el correo electrónico es un medio válido para comunicarnos sobre su solicitud.",
      ],
    },
    {
      heading: "Cambios",
      paragraphs: [
        "Podemos actualizar estos Términos. La versión vigente es la publicada en esta página, con su fecha de actualización. Los cambios no modifican contratos ya firmados.",
      ],
    },
    {
      heading: "Disposiciones generales",
      paragraphs: [
        "Si alguna disposición se declara inválida, las demás seguirán vigentes. No ejercer un derecho no implica renunciar a él.",
        `${brand} podrá ceder estos Términos a la sociedad que constituya o a quien adquiera el negocio, sin afectar los derechos de usted.`,
      ],
    },
    {
      heading: "Ley aplicable y controversias",
      paragraphs: [
        "Estos Términos se rigen por las leyes de los Estados Unidos Mexicanos.",
        `Ante cualquier diferencia, procuraremos resolverla primero de común acuerdo; escríbanos a ${email}. De no lograrse, las partes se someten a los tribunales competentes de Monterrey, Nuevo León, y renuncian a cualquier otro fuero, sin perjuicio de los derechos de las personas consumidoras y de la competencia de la Procuraduría Federal del Consumidor.`,
      ],
    },
  ],
};
