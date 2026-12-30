# Bitácora de trabajo — WASAKABE

Cada entrada lleva título, descripción y "fecha y hora - quién lo realizó". Las horas son de la zona -06:00 y salen de los commits y del historial de la sesión de trabajo. Las entradas van de la más antigua a la más reciente.

---

## Análisis del proyecto y rama de trabajo

Revisión del portafolio original (lint y build sin errores) y creación de la rama `feature/modificaciones` a partir de `main`.

2026-12-30 10:56 - Claude

---

## Cambio de marca personal a sitio empresarial

Prompt para rediseñar el sitio en Google Stitch con voz de empresa. Se quita la sección "Trayectoria", porque es experiencia personal y no de WASAKABE.

2026-12-30 11:01 - Claude, con decisiones de Alan

---

## Color de marca y hero cinematográfico

Paleta derivada del color `#112838`, con contraste comprobado, y planeta del hero con estilo de toma nocturna de cine.

2026-12-30 11:16 - Claude, con decisiones de Alan

---

## Todo el sitio en tono oscuro y textos para cualquier giro

Tras revisar el diseño generado en Stitch, se ajusta el prompt para que todas las secciones usen el color primario y para que los textos hablen a negocios de cualquier giro y tamaño, no solo de tecnología.

2026-12-30 11:22 - Claude (prompt) y Alan (diseño en Stitch)

---

## Áreas de servicio

Selección de las áreas que sí se ofrecen, agrupadas en seis tarjetas. Quedan fuera por ahora redes, servidores y soporte; producción musical y podcast; y mercadotecnia y ventas.

2026-12-30 11:29 - Alan (selección) y Claude (textos)

---

## Primera limpieza del proyecto

Se quitan las secciones del portafolio, los seis idiomas y la escena 3D anterior. En ese momento se conservan el formulario de contacto, la verificación de correo y las páginas legales.

2026-12-30 12:39 - Claude

---

## Proyecto en blanco

Commit `c31b47e`: incluye la limpieza anterior y además elimina el formulario, la verificación de correo, las páginas legales y los scripts. La versión anterior sigue completa en `main`.

2026-12-30 12:45 - Alan

---

## Retiro de dependencias sin uso

Commit `04b2ea6`: se quitan las dependencias de Supabase y Vercel de `package.json`.

2026-12-30 12:47 - Alan

---

## Arquitectura por features

`src/` queda en tres capas: `application` (arma la página), `features` (una carpeta por sección) y `common` (piezas compartidas). La dependencia va en un solo sentido: `application → features → common`. El formulario depende de la interfaz `ContactMessageSender`, no de una forma concreta de envío.

2026-12-30 12:51 - Claude, a petición de Alan

---

## Sitio empresarial construido

Navegación, hero con planeta en WebGL2, servicios, nosotros, proceso, canal, blog, contacto y pie de página, con los textos acordados. El formulario abre la aplicación de correo del visitante con el mensaje ya escrito.

2026-12-30 12:52 - Claude

---

## Regla de nombres sin abreviar

Reglas `id-length` e `id-denylist` en ESLint: el lint falla si una función o variable usa un nombre abreviado.

2026-12-30 12:53 - Claude, regla de Alan

---

## Verificación y ajuste en móvil

Lint y build sin errores, y revisión en navegador en escritorio y móvil. La luna del hero se reacomoda para que no tape el texto en pantallas angostas.

2026-12-30 12:54 - Claude

---

## Documentación

Creación de esta bitácora y actualización del `README.md` con la estructura nueva.

2026-12-30 12:56 - Claude, a petición de Alan

---

## Archivos de `src/` sin código

Se vacían todos los archivos de `src/`; quedan las carpetas y los nombres de la arquitectura por features. Las dos entradas sobre el sitio construido y su verificación ya no reflejan el código actual.

2026-12-30 13:05 - Claude, a petición de Alan

---

## Diseño de Stitch aplicado

Se lleva el código de Stitch a las features de `src/`, con sus textos, colores, tipografías e iconos. Cambios respecto al diseño: el planeta es WebGL2 propio (la imagen de Stitch exige iniciar sesión); el formulario abre el correo del visitante en vez de simular el envío; las redes apuntan a los perfiles reales; y hay menú en móvil.

2026-12-30 13:11 - Claude, con el diseño de Alan en Stitch

---

## Subida a GitHub

Commit y push de la arquitectura por features con el diseño aplicado a la rama `feature/modificaciones`.

2026-12-30 13:12 - Claude, a petición de Alan

---

## Servicios orbitando el mundo en la portada

El planeta del hero pasa a ser "Tu negocio", con los seis servicios en órbita y conectados a él. Se resaltan uno tras otro, se detienen al señalar uno y cada uno lleva a la sección de servicios.

2026-12-30 13:24 - Claude, a petición de Alan

---

## Portada a pantalla completa con fondo de espacio

El mundo y su órbita crecen hasta llenar la pantalla y la escena de ciudad con luna se cambia por un fondo de espacio: estrellas, nebulosa en los azules de la marca, órbitas lejanas y el horizonte de un planeta abajo.

2026-12-30 13:32 - Claude, a petición de Alan

---

## Subida de la portada nueva

Commit y push de la órbita de servicios y el fondo de espacio a la rama `feature/modificaciones`.

2026-12-30 13:42 - Claude, a petición de Alan

---

## Logotipo con acabado premium

El cuadro azul con las letras WK se cambia por el monograma de la marca, redibujado como vector en metal con biseles a partir de `public/images/logo.png`. El nombre usa una tipografía extendida parecida a la del logo original, con una línea de acento en el azul de la paleta (el original es roja). Se ve igual en el encabezado y en el pie.

2026-12-30 13:45 - Claude, a petición de Alan

---

## Servicios a juego con la portada

La sección de servicios continúa la escena espacial: estrellas, nebulosa y órbitas sin corte con la portada, título centrado a dos tonos y tarjetas con el mismo nodo circular de la órbita y el horizonte de un planeta. Al pasar sobre una tarjeta se enciende como el nodo activo, y cada icono de la órbita lleva ahora a la tarjeta de su servicio. Las estrellas, los movimientos y las anclas compartidas pasaron a `common`.

2026-12-30 13:50 - Claude, a petición de Alan

---

## Fondo de servicios en el color principal

El fondo de la sección de servicios pasa a ser el color principal de la marca, #112838, liso: se quitaron el degradado y la nebulosa. Se conservan las estrellas y las órbitas que la ligan con la portada.

2026-12-30 13:54 - Claude, a petición de Alan

---

## Fondo de servicios liso, como la barra de navegación

Se quitan las estrellas y las órbitas del fondo de servicios: queda el mismo color liso de la barra de navegación, #112838. La relación con la portada se mantiene en el título, las tarjetas y sus nodos.

2026-12-30 13:55 - Claude, a petición de Alan

---

## Servicios como escaparate con fotografías

Siguiendo una referencia que compartió Alan, la foto del servicio elegido llena la sección, su detalle va a la izquierda y los tres siguientes aparecen como tarjetas verticales, con flechas, barra de avance y número. Cada icono de la órbita de la portada elige su servicio. Reemplaza a las tarjetas en cuadrícula. Los títulos de esta sección usan la tipografía Oswald.

Fotos de Unsplash (Unsplash License), en `public/images/services/`:

- digital-development.jpg: https://unsplash.com/photos/8qEB0fTe9Vw
- intelligence-data-cloud.jpg: https://unsplash.com/photos/M5tzZtFCOfs
- cybersecurity.jpg: https://unsplash.com/photos/9SoCnyQmkzI
- creative-production.jpg: https://unsplash.com/photos/Wnly2mV4YKw
- consulting-training.jpg: https://unsplash.com/photos/SvYifX5HkeQ
- administration-operation.jpg: https://unsplash.com/photos/G90H3ylKC7E

2026-12-30 14:06 - Claude, a petición de Alan

---

## Transición suave entre servicios

Al cambiar de servicio, la foto nueva aparece encima de la anterior sin que el fondo se apague, el texto se funde sin que la sección cambie de alto y las tarjetas se deslizan juntas, también al dar la vuelta del último al primero.

2026-12-30 14:10 - Claude, a petición de Alan

---

## Unión entre la portada y servicios

Se quita el horizonte del planeta que separaba las dos secciones, junto con la franja plana y las órbitas cortadas. La portada se apaga poco a poco y la foto de servicios aparece desde ella.

2026-12-30 14:19 - Claude, a petición de Alan

---

## Nueva sección Nosotros

Presenta a WASAKABE con el titular «Tres oficios. Una sola firma.» y un diagrama de tres círculos (tecnología, creatividad y negocio) que se juntan al bajar la página, con la marca en el cruce. Al pasar el puntero se resalta cada área. Se probó un titular en forma de pregunta con botón de contacto, pero se sentía como anuncio y se cambió.

2026-12-30 14:33 - Claude, a petición de Alan

---

## Estilos solo con Tailwind

Se eliminan las hojas de estilo sueltas: todo pasa a clases de Tailwind en cada componente. `styles.css` queda solo con el tema (colores, fuentes, fondos y animaciones) y los estilos del documento pasan a `index.html`.

2026-12-30 14:33 - Claude, a petición de Alan

---

## Nueva sección Cómo trabajamos

Las cuatro etapas suben como un despegue, unidas por una ruta punteada con un destello que la recorre; la última es el destino. Titular «Del diagnóstico al despegue.», que ahora comparte componente con el de Nosotros. En celular las etapas se apilan unidas por una línea.

2026-12-30 14:37 - Claude, a petición de Alan

---

## Nueva sección Canal

Una pantalla sintoniza cada red con su logotipo y color, con un control remoto debajo. Cambia sola cada cinco segundos y se detiene mientras el visitante la usa. Titular «Estamos al aire.». Sustituye a un primer diseño de cuatro paneles.

2026-12-30 14:45 - Claude, a petición de Alan

---

## Nueva sección Blog

Portada de revista: un artículo destacado grande y dos apilados a la derecha (en celular, uno bajo otro). Cada tarjeta tiene una ilustración propia en movimiento, su color y su número. Titular «Ideas y reflexiones.». Como los artículos todavía no existen, cada tarjeta dice «Próximamente» en lugar de enlazar.

2026-12-30 15:04 - Claude, a petición de Alan

---

## Blog con el diseño de Servicios

El Blog ahora es un escaparate como el de Servicios: foto de fondo, artículo elegido a la izquierda y carrusel con los demás. El diseño se comparte entre ambas secciones (`common/components/showcase`).

Fotos de Unsplash (Unsplash License), en `public/images/blog/`:

- hexagonal-architecture.jpg: https://unsplash.com/photos/CtuF0Mxid1A
- ai-agents.jpg: https://unsplash.com/photos/I2JGk3dWD-o
- audio-mixing.jpg: https://unsplash.com/photos/E6TuskUaD4c

2026-12-30 15:18 - Claude, a petición de Alan

---

## Blog y contacto conectados a Supabase

Los artículos se leen de la tabla `blog_articles` y los mensajes del formulario se guardan en `contact_messages`. Hay que ejecutar `supabase/migrations/0003_blog_and_contact.sql` en el SQL Editor de Supabase y tener `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en `.env` (ver `.env.example`). Si Supabase no responde, el Blog muestra los tres artículos de respaldo y el formulario pide escribir por correo. Los mensajes ya no abren la aplicación de correo del visitante: se consultan en Supabase.

2026-12-30 15:18 - Claude, a petición de Alan

---

## Nueva sección Contacto

El formulario es una carta sobre aéreo: se completan los espacios («Hola, soy… de…»), el asunto se elige con botones y un timbre con el monograma la remata. Al enviar, un avión de papel cruza la carta y deja el acuse. Debajo queda el correo como alternativa. Titular «¿Tu empresa tiene un proyecto?».

2026-12-30 15:31 - Claude, a petición de Alan

---

## Nuevo pie de página

Pie minimalista: la marca, «Aviso de Privacidad», «Términos y Condiciones» y los derechos reservados en una sola franja. No repite secciones ni servicios porque ya están en el menú. Los documentos aún no existen y se muestran como texto; al darles dirección en `legal-documents.ts` se vuelven enlaces. También se corrigió el correo de la carta de Contacto, que en celular se partía a media palabra.

2026-12-30 15:51 - Claude, a petición de Alan

---

## Aviso de Privacidad y Términos y Condiciones

Cada documento tiene su página (`/aviso-de-privacidad` y `/terminos-y-condiciones`, las rutas del sitio anterior) y el pie los enlaza. Hablan como empresa (WASAKABE, de usted), con domicilio en Monterrey, Nuevo León. Parten de los textos de `main`, puestos al día con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (DOF 20-03-2025, reformada el 14-11-2025) y ampliados: datos de clientes y facturación, datos tratados por cuenta de clientes, finalidades opcionales, derechos ARCO, servicios, propiedad intelectual, responsabilidad y controversias en Monterrey. El formulario muestra el aviso simplificado.

Pendiente: revisión de un abogado, y la dirección completa y la razón social cuando existan (`src/features/legal/constants/legal-owner.ts`).

2026-12-30 16:03 - Claude, a petición de Alan

---

## Casilla de aceptación en Contacto

Antes de enviar hay que marcar «He leído y acepto el Aviso de Privacidad y los Términos y Condiciones»; sin ella el navegador no envía el mensaje. Va debajo del aviso simplificado. La base de datos todavía no guarda constancia de la aceptación.

2026-12-30 16:06 - Claude, a petición de Alan

---

## Constancia de aceptación en Supabase

Cada mensaje guarda la versión del aviso y los términos que la persona aceptó (`consent_version`); la fecha y hora ya las pone el servidor en `created_at`. La versión vive en `src/features/legal/constants/legal-version.ts` y hay que cambiarla cuando cambie un documento. El script `supabase/migrations/0004_contact_consent.sql` ya se ejecutó en Supabase y se comprobó: rechaza un mensaje sin versión y guarda uno con ella.

2026-12-30 16:08 - Claude, a petición de Alan

---

## Tipo del envío del formulario

El formulario de Contacto usaba `FormEvent`, marcado como obsoleto en los tipos de React 19; ahora usa `SubmitEvent`. Se revisó el resto de `src` y no quedan APIs obsoletas.

2026-12-30 16:31 - Claude, a petición de Alan

---

## Aviso de APIs obsoletas en ESLint

`npm run lint` ahora falla si el código usa un tipo o API marcado como `@deprecated` (regla `@typescript-eslint/no-deprecated`, que lee los tipos del proyecto).

2026-12-30 16:34 - Claude, a petición de Alan

---

## Sitio solo en español

Se quitó del menú el botón ES/EN, que solo cambiaba su etiqueta: por ahora no hay textos en inglés.

2026-12-30 16:38 - Claude, a petición de Alan

---

## Prettier

Instalado como dependencia de desarrollo; `npm run prettier` formatea (y reescribe) todo el proyecto. Se aplicó a todo el proyecto con su configuración por defecto (sin archivo propio); lint y build siguen pasando.

2026-12-30 16:38 - Claude, a petición de Alan
