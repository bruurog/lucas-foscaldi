# lucas-foscaldi

Proyecto de la landing de **Lucas Foscaldi**, creado el 2026-11-20 desde la
plantilla `landing-starter` de la agencia. Estado, pendientes y datos del
cliente en `docs/HANDOFF.md`; investigación de marca en
`docs/RESEARCH_LUCAS_FOSCALDI.md`. La landing está en **beta** en `/`
(`src/app/(lucas-foscaldi)/`), con fotos provisionales y en noindex.

Lo que sigue describe la plantilla de origen.

Plantilla técnica de la agencia para landings de alta conversión. **No es una
landing ni un diseño**: es la infraestructura sobre la que se construye cada
cliente.

Next.js 16.4.6 (App Router, Turbopack) · React 19.2.4 · TypeScript estricto ·
Tailwind CSS 4 · npm · Node 24.

Incluye: SEO base con indexación consciente, 404 y error, tracking inactivo por
defecto y con consentimiento, formulario de leads con validación en servidor y
sin éxitos falsos, atribución de campaña, generador de landings, smoke test y CI.

## Crear un proyecto de cliente desde esta plantilla

Con `landing-starter` publicado como **GitHub Template Repository** privado:

```bash
gh repo create <OWNER>/<slug-cliente> --private --template <OWNER>/landing-starter --clone
cd <slug-cliente>
npm ci
cp .env.example .env.local
```

Después, en el proyecto nuevo:

1. `src/lib/site.ts`: nombre, idioma, locale, país por defecto, rutas legales y
   reglas del formulario.
2. `package.json`: `"name"` = slug del cliente.
3. `src/styles/theme.css`: tokens de marca.
4. `npm run new:landing -- <slug>` (o `--root` para la landing de "/").
5. Vincular Vercel y cargar variables: ver `docs/HANDOFF.md`.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en http://localhost:3000 |
| `npm run check` | lint + typecheck + build (obligatorio antes de entregar) |
| `npm run smoke` | Tras un build: 404, noindex, tracking ausente por defecto, contrato de `/api/leads`. Puerto con `SMOKE_PORT` (por defecto 3210) |
| `npm run new:landing -- <slug> [--root]` | Crea `src/app/<slug>/` desde `templates/landing/`; nunca sobrescribe |
| `npm run typecheck` | `next typegen && tsc --noEmit` |
| `npm run lint` | ESLint (`eslint-config-next`) |

## Rutas

| URL | Qué es | Indexable |
| --- | --- | --- |
| `/` | Landing de Lucas Foscaldi + CLASE (beta), `src/app/(lucas-foscaldi)/`, `leadSource` = `lucas-foscaldi` | No (beta; no está en `PUBLISHED_LANDINGS`) |
| `/gracias` | Confirmación de la solicitud | No, nunca |
| `/privacidad`, `/cookies` | Rutas legales reservadas (texto pendiente del cliente) | No |
| `/api/leads` | Recepción de leads (POST) | — |
| `/robots.txt`, `/sitemap.xml` | Según la regla de indexación | — |

Al crear landings, añadirlas a esta tabla con su carpeta y su `leadSource`.

## Variables de entorno

Todas opcionales; vacías, cada integración queda inactiva. Detalle en
`.env.example` y `docs/INTEGRATIONS.md`.

| Variable | Ámbito | Efecto |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | público | URL real: canonical, og:url, sitemap |
| `NEXT_PUBLIC_SITE_INDEXABLE` | público | `true` solo al publicar conscientemente |
| `NEXT_PUBLIC_CONSENT_MODE` | público | `required` (defecto) o `not-required` |
| `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GTM_ORIGIN` | público | GTM con Consent Mode v2 |
| `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | público | Carga directa tras consentimiento |
| `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET` | servidor | Destino de `/api/leads` |

## Documentación

- `AGENTS.md`: reglas para agentes de IA (y para personas).
- `docs/ARCHITECTURE.md`: capas, árbol, indexación, tracking, leads y dependencias.
- `docs/CONVENTIONS.md`: nombres, CSS, imágenes, fuentes, formularios y checklist de PR.
- `docs/INTEGRATIONS.md`: qué está implementado, cómo activarlo y qué no.
- `docs/HANDOFF.md`: estado verificado, pendientes y pasos con GitHub y Vercel.
- `docs/RESEARCH_LUCAS_FOSCALDI.md`: investigación de marca de Lucas Foscaldi y
  CLASE (contexto para el diseño; no es documentación técnica).
- `docs/BRIEF_LUCAS_FOSCALDI.md`, `docs/COPY_LUCAS_FOSCALDI_DRAFT.md`,
  `docs/DESIGN_DIRECTION_LUCAS_FOSCALDI.md` y
  `docs/CONVERSION_STRATEGY_CLASE_HQ.md`: propuesta creativa, copy, sistema
  visual y conversión (en revisión).
