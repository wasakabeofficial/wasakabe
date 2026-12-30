# WASAKABE

Sitio web empresarial de WASAKABE. En reconstrucción a partir de un diseño nuevo.

## Stack

React 19, TypeScript, Vite 8 y Tailwind CSS 4. El formulario de contacto guarda en Supabase y verifica el correo con `api/verify-email.js` (Vercel Functions).

## Empezar

```bash
npm install
npm run dev
```

La verificación de correo corre aparte en desarrollo:

```bash
node api/verify-email.js
```

## Variables de entorno (`.env`)

| Variable | Uso |
|----------|-----|
| `VITE_SUPABASE_URL` | URL del proyecto de Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Clave pública de Supabase |

## Estructura

```
api/              Verificación de correo (serverless)
public/           Logo, robots.txt y sitemap
src/core/         Dominio: validación de correo e interfaces
src/application/  Caso de uso de contacto
src/infrastructure/  Supabase y verificadores
src/presentation/ Páginas, hooks y composition root
```

## Versión anterior

El portafolio anterior está completo en la rama `main`.
