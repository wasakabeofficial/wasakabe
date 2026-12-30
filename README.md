# WASAKABE

Sitio web empresarial de WASAKABE.

## Stack

React 19, TypeScript, Vite 8 y Tailwind CSS 4. Iconos de Material Symbols y planeta del hero en WebGL2, sin librerías 3D.

## Empezar

```bash
npm install
npm run dev
```

## Estructura

```
src/application/   Arma la página y elige las implementaciones
src/features/      Una carpeta por sección (components, constants, hooks, lib, types)
src/common/        Componentes, constantes, utilidades y estilos compartidos
```

Reglas:

- La dependencia va en un solo sentido: `application → features → common`.
- Una feature no importa de otra; lo que las conecta va en `application`.
- Cada feature se usa desde fuera solo por su `index.ts`.
- Nombres completos, sin abreviaturas (lo revisa ESLint).

## Pendiente antes de publicar

- Páginas de términos y aviso de privacidad (los enlaces del pie aún no llevan a nada).
- El botón ES/EN solo cambia la etiqueta.
- Los artículos del blog no existen todavía.
- El formulario abre el correo del visitante; para enviarlo desde un servidor, crear otra implementación de `ContactMessageSender`.

## Bitácora

El historial de trabajo está en [DOCUMENTATION.md](DOCUMENTATION.md).

## Versión anterior

El portafolio anterior está completo en la rama `main`.
