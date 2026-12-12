# Handoff: lucas-foscaldi

Documento técnico del proyecto. La investigación de marca está aparte, en
`docs/RESEARCH_LUCAS_FOSCALDI.md`.

## Ficha

| Campo | Valor |
| --- | --- |
| Cliente | Lucas Foscaldi |
| Proyecto | Landing Lucas Foscaldi |
| Slug técnico | `lucas-foscaldi` (`package.json` y `package-lock.json`) |
| Ruta local | `C:\Users\Bruno\Desktop\Lucas Foscaldi` |
| Origen | Copia de `landing-starter` (commit `28d7cef`) del 2026-11-20, sin historial Git, sin `node_modules`, `.next`, `.vercel` ni `.env*` locales |
| Idioma | Español (`lang="es"`) |
| Ruta inicial | `/` (hoy, la pantalla provisional "Proyecto en preparación", en noindex) |
| Mercado, locale y país | **Argentina** (confirmado el 2026-11-20): `locale` = `es_AR`, `defaultCountry` = `AR` en `src/lib/site.ts` |
| Dominio | **Pendiente**. foscaldi.com existe pero hoy no responde (HTTPS falla y HTTP da 403); ver la investigación |
| Repositorio GitHub | **Pendiente**: ninguno confirmado para este cliente |
| Proyecto Vercel | **No existe**: ver "Estado de Vercel" |

## Stack (versiones instaladas y verificadas el 2026-11-20)

Next.js 16.4.6 (App Router, Turbopack) · React 19.2.4 · TypeScript 5 (estricto)
· Tailwind CSS 4 (`@tailwindcss/postcss`) · ESLint 9 + `eslint-config-next`
16.4.6 · npm 11.16 · Node 24 (`.nvmrc` = 24, `engines` = `24.x`).

## Estructura de carpetas

La arquitectura completa está en `docs/ARCHITECTURE.md`. Resumen:

```
src/app/                 rutas: "/" provisional, (legal)/, api/leads, 404, error, robots, sitemap
src/app/<slug>/          cada landing (todavía no hay ninguna)
src/components/ui/       Container, Dialog, Reveal (núcleo sin diseño)
src/components/tracking/ GTM, Clarity, Pixel, banner de consentimiento (inactivos sin variables)
src/content/ui.ts        textos de sistema
src/lib/                 site.ts, seo, indexing, landings, leads, tracking, atribución
src/styles/theme.css     el único @theme: tokens neutros, sin marca todavía
templates/landing/       plantilla que usa el generador
scripts/                 new-landing.mjs, smoke.mjs
docs/                    ARCHITECTURE, CONVENTIONS, INTEGRATIONS, HANDOFF, RESEARCH_LUCAS_FOSCALDI,
                         BRIEF_LUCAS_FOSCALDI, COPY_LUCAS_FOSCALDI_DRAFT,
                         DESIGN_DIRECTION_LUCAS_FOSCALDI, CONVERSION_STRATEGY_CLASE_HQ
```

**Fase actual (2026-11-20):** **beta implementada en local** (orden
"COMENZAR DISEÑO"). Decisiones en `docs/BRIEF_LUCAS_FOSCALDI.md`, sección 0;
plan técnico en `docs/DESIGN_DIRECTION_LUCAS_FOSCALDI.md`, sección 9. Sin
commit, sin push y sin deploy.

## Beta de la landing (2026-11-20)

**Dónde:** `src/app/(lucas-foscaldi)/` sirve `/` y `/gracias`. La pantalla
provisional se retiró con `new:landing --root`.

| Pieza | Archivo |
| --- | --- |
| Copy, enlaces, ficha técnica y preguntas | `content.ts` (único lugar a editar para textos) |
| Fuentes (Instrument Serif, Manrope, Courier Prime) | `fonts.ts`, aplicadas en `layout.tsx` |
| Tokens y estilos "Corte de Director" | `landing.css` (todo bajo `.lp-lucas-foscaldi`) |
| Secciones S1-S9 | `_sections/` (Apertura, Enfoque, Historia, Oportunidad, Clase, Archivo, Solicitud, Preguntas, Creditos) |
| Piezas | `_components/` (Navegacion, Subtitulo, GuionEscenas, Sello, SolicitudForm, Titular) |
| Fotos provisionales | `_assets/*.jpg` |

**Cómo reemplazar material provisional:**

- **Fotos:** sobrescribir los archivos de `_assets/` con el mismo nombre y la
  misma proporción: `hero-panoramica.jpg` (2,39:1), `hero-vertical.jpg` (9:16,
  toma propia), `guion-{oficina,habitacion,trabajo,retrato}.jpg` (4:5),
  `clase-encuentro.jpg` (3:2; en escritorio se recorta a 4:5),
  `archivo-{generacion,encuentros,podcast}.jpg` (4:3). JPG/WebP de hasta
  ~2400 px. `grano.png` no es una foto: es la textura del fondo.
- **Sello / monograma:** en `_components/Sello.tsx`, reemplazar el bloque
  `<text>C</text>` por el `<path>` de la "C" oficial, o pasar a una foto macro
  del lacre con `next/image`.
- **Ficha técnica y preguntas:** completar los `null` en `content.ts`
  (`CLASE.ficha`, `PREGUNTAS.items`). Lo que tiene valor se publica solo.
- **Destino de las solicitudes:** `LEADS_WEBHOOK_URL` (+ `LEADS_WEBHOOK_SECRET`).
  Sin destino, `/api/leads` responde 503 y el formulario deriva a `@clase.hq`.

**Cambios al núcleo (aprobados en el plan):**

- `src/lib/leads/schema.ts`: `answers` genéricas (`sanitizeAnswers`) y
  `webhook.ts` las envía como `answer_*`. Documentado en `INTEGRATIONS.md` y
  `CONVENTIONS.md`.
- `src/lib/site.ts`: `requirePhone: true` (WhatsApp obligatorio).
- `src/content/ui.ts`: textos de sistema en voseo.
- `scripts/smoke.mjs`: el lead válido de prueba lleva teléfono y `answers`.

**Desvíos respecto del plan (y por qué):**

- **Archivo:** los podcasts **enlazan** a YouTube en vez de usar una fachada
  con reproductor incrustado. Es más simple, no carga cookies de terceros y no
  suma JS.
- **`backdrop-filter`:** el pipeline de CSS lo descarta si se escribe a mano
  en `landing.css`. Va como utilidad de Tailwind en el JSX
  (`backdrop-blur-md`).

**Verificado (2026-11-20):**

- `npm run check` (lint + typecheck + build) en verde: todas las páginas son
  estáticas y solo `/api/leads` es dinámica.
- `npm run smoke`: 17/17.
- Prueba de punta a punta contra un webhook falso en 127.0.0.1: 200, una sola
  entrega, `answer_etapa`, `answer_instagram` y `answer_mensaje`
  normalizados, clave inválida y respuesta vacía descartadas, sin WhatsApp →
  400, `phone_default_country` = AR.
- Navegador (desarrollo):
  - formulario vacío → 5 errores en voseo y foco en el primer campo;
    formulario completo sin destino → 503 y mensaje que deriva a Instagram;
  - sin scroll horizontal a 360, 375, 390, 430, 1024 y 1440 px;
  - CTA del hero visible sin scroll a 375×667;
  - un solo `<h1>` y todos los campos con `<label>`;
  - escena activa del guion, sello de la invitación sobresaliendo de la
    tarjeta y `/gracias` con el sello.

**No verificado todavía:**

- Comportamiento con `prefers-reduced-motion` en un navegador real (las
  reglas están en `landing.css`).
- Lighthouse y Core Web Vitals (requieren preview en Vercel).
- Safari iOS y Android reales.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm ci` | Instala desde el lockfile |
| `npm run dev` | Desarrollo en http://localhost:3000 |
| `npm run lint` | ESLint |
| `npm run typecheck` | `next typegen && tsc --noEmit` |
| `npm run build` | Build de producción |
| `npm run check` | lint + typecheck + build (obligatorio antes de entregar) |
| `npm run smoke` | Tras un build: 404, noindex, tracking ausente, contrato de `/api/leads` (puerto `SMOKE_PORT`, 3210 por defecto) |
| `npm run new:landing -- <slug> [--root]` | Crea una landing desde `templates/landing/`; nunca sobrescribe |

## Desarrollo

1. `npm ci`, y copiar `.env.example` a `.env.local` (ya está hecho en esta
   máquina).
2. `npm run dev`.
3. Antes de dar algo por terminado: `npm run check` y `npm run smoke`.
4. Leer la guía de `node_modules/next/dist/docs/` del tema a tocar (ver
   `AGENTS.md`).

### Cómo generar la landing

- Para que la landing quede en `/`: `npm run new:landing -- <slug> --root`.
  Exige retirar antes `src/app/page.tsx` (la pantalla provisional), así que se
  hará **cuando se autorice el desarrollo (PROMPT 2)**, no antes.
- Para una ruta propia: `npm run new:landing -- <slug>` → `/<slug>`.
- Publicar es un acto aparte: añadir la ruta a `PUBLISHED_LANDINGS`
  (`src/lib/landings.ts`) y `NEXT_PUBLIC_SITE_INDEXABLE=true` solo en
  producción, el día del lanzamiento.

### Cómo incorporar componentes

- Lo que pertenece a una sola landing va en `src/app/<slug>/_sections/` o
  `_components/`, con sus estilos en `landing.css` bajo `.lp-<slug>`.
- Lo reutilizable y sin diseño va al núcleo (`src/components/ui/`, `src/lib/`).
- Formularios: siempre `useLeadForm` + `/api/leads` (nunca un `fetch` directo a
  un CRM).
- Fuentes: con `next/font` en el layout de la landing que las usa, nunca en el
  raíz. Ver `docs/CONVENTIONS.md`.
- Nada de dependencias nuevas sin justificarlas en `docs/ARCHITECTURE.md`.

## Variables de entorno

Todas vacías en `.env.local`, así que todas las integraciones están inactivas.
El detalle está en `.env.example` y `docs/INTEGRATIONS.md`.

| Variable | Estado |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Vacía (pendiente de dominio) |
| `NEXT_PUBLIC_SITE_INDEXABLE` | Vacía → noindex |
| `NEXT_PUBLIC_CONSENT_MODE` | Vacía → `required` |
| `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GTM_ORIGIN` | Vacías (tracking desactivado) |
| `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | Vacías |
| `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET` | Vacías → `/api/leads` responde 503 (nunca un éxito falso) |

## Integraciones pendientes

- Destino de los leads (webhook o CRM) según la acción de conversión que se
  defina.
- GTM, Clarity y Meta Pixel: IDs del cliente y decisión sobre la CMP.
- Textos legales de `/privacidad` y `/cookies` (titular y país del
  responsable).
- Dominio y `NEXT_PUBLIC_SITE_URL`.

## Estado de GitHub (2026-11-20)

- Git local inicializado en `main`, **sin commits** y **sin remoto**.
- `.gitignore` revisado: excluye `.env*` (salvo `.env.example`), `.vercel`,
  `.next`, `node_modules`, `*.tsbuildinfo` y `next-env.d.ts`.
- `gh` (GitHub CLI) **no está instalado** en esta máquina.
- La URL `https://github.com/lpmanuelazuluaga/landing.git`, mencionada en un
  prompt anterior, **no se usó ni se inspeccionó**. Por el nombre, y porque el
  equipo Synx Build de Vercel tiene un proyecto `manuelazuluaga`, todo indica
  que es de **otro cliente**. No usar sin autorización explícita.
- Falta saber: el owner (organización o usuario), el nombre del repositorio y
  si es privado o público. El push requiere autorización.

## Estado de Vercel (2026-11-20)

- Vercel CLI 61.1.0 instalada y con sesión iniciada (usuario `bruurog02-1817`).
- Equipos visibles: **Bruno's projects** (plan **Hobby**, que según los términos
  de Vercel no admite uso comercial) y **Synx Build** (plan **Pro**, con
  proyectos de otros clientes de la agencia).
- **No existe** ningún proyecto `lucas-foscaldi` en ninguno de los dos
  equipos. No se creó ni se vinculó nada.
- Falta saber: en qué equipo crearlo (presumiblemente Synx Build, por ser Pro;
  a confirmar), el repositorio a conectar y si se autoriza el primer deploy de
  preview.

## Estado de las verificaciones

Ver "Verificaciones del proyecto (2026-11-20)" justo debajo. El historial de
la plantilla está en el anexo.

## Próximas tareas para Bruno

1. Revisar la beta en local (`npm run dev` → http://localhost:3000) y pedir
   ajustes.
2. Definir la oferta de CLASE y el destino de las solicitudes (webhook o
   CRM) antes de publicar.
3. Subir las fotos definitivas y el logo oficial de CLASE (la "C" y el
   wordmark, en vector).
4. Confirmar el repositorio GitHub (owner, nombre, visibilidad) e instalar y
   autenticar `gh`, o crear el repositorio vacío por web.
5. Confirmar el equipo de Vercel y autorizar la creación del proyecto y el
   primer deploy de preview.

## Verificaciones del proyecto (2026-11-20)

| Verificación | Resultado |
| --- | --- |
| Estructura copiada desde `landing-starter` | ✔ 63 archivos; `landing-starter` sin cambios (hashes idénticos, HEAD `28d7cef`, árbol limpio) |
| `npm ci` | ✔ (aviso conocido de `allow-scripts` en `unrs-resolver`) |
| `npm run lint` | ✔ exit 0 |
| `npm run typecheck` | ✔ exit 0 |
| `npm run build` / `npm run check` | ✔ todas las páginas estáticas; solo `/api/leads` es dinámica |
| `npm run smoke` | ✔ 17/17 (404, noindex, sin GTM/Clarity/Pixel, `/api/leads` 405/415/400/honeypot/503) |
| Archivos versionables | 64 archivos; `git add --dry-run` no incluye `.env.local`, `node_modules`, `.next` ni `.vercel` |
| Actualización de `next` y `eslint-config-next` a 16.4.6 (aprobada el 2026-11-20) | ✔ `check` en verde y `smoke` aprobado después de actualizar |
| `npm audit --omit=dev` | ✔ 0 vulnerabilidades (antes, 1 crítico en `next` 16.3.8) |
| `npm audit` completo | ⚠ 7 moderados en herramientas de lint (`minimatch` dentro de `@typescript-eslint/*`), solo en desarrollo; `npm audit fix` los resolvería sin cambios mayores (no aplicado) |
| Secretos en el repositorio | ✔ ninguno (`.env.local` ignorado y vacío) |
| Tracking | ✔ desactivado (sin IDs) |
| Formularios | ✔ sin destino real (`/api/leads` → 503) |
| Página provisional | ✔ noindex (cabecera y meta) |

## Pendientes del cliente

La lista priorizada está en el informe del PROMPT 1 y en la sección M de
`docs/RESEARCH_LUCAS_FOSCALDI.md`.

---

# Anexo: handoff heredado de `landing-starter` (estado al 2026-10-14)

Se conserva como referencia de lo verificado en la plantilla. Las rutas y
estados de Git que menciona son los de la plantilla, no los de este proyecto.

## Qué es y qué no es

- **Es** infraestructura lista para construir: SEO con indexación consciente,
  404/error, tracking inactivo por defecto y con consentimiento, `/api/leads` sin
  éxitos falsos, atribución, generador de landings, smoke test, CI y
  documentación.
- **No es** una landing ni un diseño. `/` es una pantalla provisional ("Proyecto
  en preparación"), siempre noindex. No contiene nada de Pilar Sousa ni de otro
  cliente: ni código copiado, ni historial, ni assets, ni IDs, ni textos.

## Decisión de versión: Next 16.3.8, no 16.2.9

La auditoría validó 16.2.9, pero `npm audit` sobre esa versión marcó 17 avisos de
`next`. Entre ellos hay 3 críticos:

- RCE en servidores Windows (corregido en 16.3.3);
- RCE en la optimización de imágenes AVIF (corregido en 16.3.3);
- RCE en `next/og` (corregido en 16.3.6).

Ningún parche de la línea 16.2 los corrige.

- Se fijó **16.3.8** (publicada el 2026-09-30), la primera que corrige todos los
  avisos de `next`. Además arrastra `postcss` 8.5.23 y `sharp` 0.35.5, también
  parcheados.
- Se descartó 16.4.1 por haberse publicado el mismo día de la creación de la
  plantilla.
- `eslint-config-next` se fijó a la misma versión.
- Leyendo la documentación incluida de 16.3.8: `error.tsx` usa `retry()` (estable
  desde 16.3.0) y `server-only` no necesita el paquete de npm.

## Verificaciones realizadas (2026-10-14, Windows 11, Node 24.18.0, npm 11.16.0)

| Verificación | Resultado |
| --- | --- |
| `landing-starter` no existía antes de crearla | ✔ comprobado antes del scaffold |
| `create-next-app@16.2.9 --help`: flags reales | ✔ (no existen `--turbopack` ni `--no-react-compiler`, que sí cita la documentación) |
| Node en Vercel | ✔ docs de Vercel: `24.x` (por defecto) y `22.x`; Node 20 deprecado el 2026-10-01 → `.nvmrc` 24, `engines` `24.x`, CI con `.nvmrc` |
| Versiones de las Actions oficiales | ✔ `actions/checkout@v7` (v7.0.1), `actions/setup-node@v7` (v7.1.0), por `git ls-remote` |
| `npm ci` desde el lockfile | ✔ |
| `npm run lint` | ✔ 0 errores, 0 warnings |
| `npm run typecheck` | ✔ |
| `npm run build` | ✔ todas las páginas estáticas; solo `/api/leads` es dinámica |
| `npm run smoke` (sin variables) | ✔ 17/17: `/` 200, 404 real, `X-Robots-Tag` y meta noindex, robots sin `Disallow`, sitemap vacío, sin GTM/Clarity/Pixel, `/api/leads` 405/415/400/honeypot/503 |
| Generador de landings | ✔ crea `/slug` y `/slug/gracias` (noindex, sin canonical sin URL real); rechaza colisión, slug inválido, reservado y `--root` con `page.tsx` presente; sin placeholders sin reemplazar |
| Entrega de leads contra un webhook falso local (127.0.0.1) | ✔ 14/14: 200 con payload plano normalizado, cabeceras `Idempotency-Key` y `X-Webhook-Secret`, reenvío y envíos simultáneos → 1 sola entrega, destino 500 → 502, webhook `http` externo → 503 sin envío |
| Tracking con IDs **ficticios** en un Chrome headless real, con la red externa bloqueada | ✔ 11/11: GTM con Consent Mode `denied`; sin `noscript` con consentimiento obligatorio; Clarity/Pixel ausentes y sin peticiones antes de decidir; rechazar → nada; aceptar → ambos; solo analítica → Clarity sí, Pixel no |
| Capturas a 390 px de `/`, landing de prueba y 404 | ✔ sin scroll horizontal (`scrollWidth - innerWidth = 0`) |
| `server-only`: importar `src/lib/leads/server/*` desde un componente cliente | ✔ el build falla, como debe |
| `.gitignore` | ✔ ignora `.env`, `.env.local`, `.env.*.local`, `.vercel/`, `.next/`, `node_modules/`, `*.tsbuildinfo`, `next-env.d.ts`; versiona `.env.example` |
| Secretos, rastros de otros clientes y binarios en el repositorio | ✔ ninguno (búsqueda de patrones de webhooks y claves, IDs y dominios de Pilar, archivos de imagen, fuente o PDF) |
| `npm audit --omit=dev` | ✔ 0 vulnerabilidades |
| `npm audit` completo | ⚠ 5 "high" en `braces` → `micromatch` → `fast-glob` → `@next/eslint-plugin-next`: solo herramienta de lint (desarrollo), sin versión corregida; no llega al build ni a producción |
| Repositorio Pilar Sousa | ✔ sin cambios atribuibles a este trabajo (ver "Estado de Git") |

Las landings, el webhook falso y los IDs ficticios de las pruebas se eliminaron:
la plantilla queda limpia.

## NO VERIFICADO

- **GitHub:** `gh` no está instalado y no hay owner de la agencia definido. No se
  creó ningún repositorio remoto ni se marcó como template.
- **Vercel:** CLI no instalada. Ni deploy, ni proyecto, ni sintaxis de los
  comandos de `vercel` en la versión que se instale.
- **Workflow de CI:** escrito con versiones verificadas, pero nunca ejecutado en
  GitHub Actions.
- **Protección de rama** en repos privados: depende del plan de GitHub.
- **Plan de Vercel** apto para uso comercial (el Hobby no lo es según sus
  términos; confirmar vigentes) y coste de Analytics/Speed Insights.
- **Comportamiento real de GTM y de una CMP:** las pruebas bloquearon la red;
  solo se verificó la cola de `dataLayer` y el orden de Consent Mode.
- **`Dialog` y `Reveal`:** compilan y pasan lint, pero no se probaron
  interactivamente en navegador. La plantilla no los usa todavía.
- **Rendimiento:** Lighthouse y Core Web Vitals de campo no medidos (requiere
  despliegue).
- **Safari iOS real y Android:** pendientes de prueba en dispositivos.
- **Adecuación legal del banner y de los textos:** es una base técnica, no
  asesoramiento legal.
- **API de Systeme.io y claves vigentes de Supabase:** documentadas como no
  implementadas.
- **Avisos `npm warn allow-scripts`:** npm 11.16 advierte que `unrs-resolver`
  (dependencia del lint) tiene un script de instalación sin aprobar. El lint
  funciona igual; no se aprobó a ciegas.

## Estado de Git

- `landing-starter`: repositorio local en `main`, con el commit inicial. Sin
  remoto.
- Pilar Sousa: HEAD `5bad05d`. Su único archivo sin trackear es
  `LANDING_PROJECT_INFRASTRUCTURE_AUDIT.md`, creado en la auditoría anterior.
  Este trabajo no escribió en ese repositorio.

## Pendiente de permisos o autenticación

### 1. Instalar y autenticar herramientas (una vez por máquina)

Windows (PowerShell o Git Bash):

```bash
winget install --id GitHub.cli -e      # GitHub CLI
npm install -g vercel                  # Vercel CLI
# abrir una terminal nueva para que el PATH se actualice
gh auth login                          # GitHub.com → HTTPS → navegador
gh auth status                         # debe mostrar la cuenta y los scopes
gh auth refresh -s workflow            # necesario para subir .github/workflows
vercel login                           # navegador
vercel whoami
```

macOS: `brew install gh` y `npm install -g vercel`; el resto, igual.

Reglas:

- Nunca pegar tokens en un chat ni guardarlos en el repositorio.
- "CLI instalada" no es "sesión autenticada": comprobar siempre `gh auth status`
  y `vercel whoami` antes de crear nada.

### 2. Publicar landing-starter como GitHub Template Repository privado

Requiere un owner de la agencia definido (`<OWNER>`, organización o usuario) y
**no usar por defecto la cuenta personal autenticada**.

```bash
cd C:/Users/Bruno/Desktop/landing-starter
gh repo view <OWNER>/landing-starter && echo "YA EXISTE: no continuar"
gh repo create <OWNER>/landing-starter --private --source . --remote origin --push \
  --description "Plantilla técnica de landings de la agencia"
gh repo edit <OWNER>/landing-starter --template
gh repo view <OWNER>/landing-starter --json url,visibility,isTemplate
```

Alternativa web: GitHub → repositorio → Settings → General → marcar
**Template repository**.

Comprobar que en Actions el workflow `check` termina en verde tras el primer
push.

### 3. Crear un cliente desde la plantilla

```bash
gh repo create <OWNER>/<slug> --private --template <OWNER>/landing-starter --clone
cd <slug>
npm ci && cp .env.example .env.local
npm pkg set name="<slug>"            # y completar src/lib/site.ts
npm run new:landing -- <landing> [--root]
npm run check && npm run smoke
git add -A && git commit -m "chore: inicializa <slug> desde landing-starter" && git push
```

Vercel, por cliente (sintaxis a confirmar con `vercel --help` de la versión
instalada):

```bash
vercel link --yes --project <slug> --scope <team>
vercel git connect                   # deploy automático desde main; previews por rama
printf '%s' "<valor>" | vercel env add LEADS_WEBHOOK_URL production
```

Requisitos humanos:

- la Vercel GitHub App debe tener acceso al repositorio;
- los valores reales (GTM, webhook) salen de las cuentas del cliente;
- el DNS del dominio se configura en su registrador con los registros que muestre
  Vercel;
- `NEXT_PUBLIC_SITE_INDEXABLE=true` solo el día que se publique.

## Limitaciones conocidas

- **Deduplicación:** la de `/api/leads` vive en memoria (por instancia, 15 min).
  La durable es del receptor (`event_id`, update por email) o de Supabase con
  índice único (receta en `INTEGRATIONS.md`).
- **Destino de leads:** solo hay un destino implementado (webhook).
- **Revocar consentimiento:** recarga la página, porque un script ejecutado no
  se descarga.
- **GTM:** el loader personalizado de proveedores de server-side con parámetros
  ofuscados no está soportado; sí `NEXT_PUBLIC_GTM_ORIGIN` estándar.
- **Smoke test:** usa el puerto 3210. Si está ocupado, aborta y pide otro
  (`SMOKE_PORT=3290 npm run smoke`); en esta máquina el 3215 lo ocupa un servicio
  ajeno.

## Próximos pasos

1. Definir el owner de la agencia, instalar y autenticar `gh` y `vercel`, y
   publicar el template (punto 2).
2. Ejecutar la prueba piloto con un cliente ficticio y corregir lo que falle
   antes de usarla con clientes reales.
3. Con el piloto, cerrar lo NO VERIFICADO de Vercel (comandos, Node 24, previews
   con noindex) y medir Lighthouse en el preview.
4. Decidir la CMP estándar para la UE y documentar su configuración en GTM.
5. Revisar trimestralmente las versiones fijadas (`next`, `eslint-config-next`,
   Actions) y ejecutar `npm audit`.
