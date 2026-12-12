# Dirección de diseño: "Corte de Director"

Estado: **implementada como beta** (2026-11-20) en `src/app/(lucas-foscaldi)/`.
Los desvíos respecto de este plan y lo verificado están en `docs/HANDOFF.md`,
sección "Beta de la landing".

Etiquetas: **[V]** verificado · **[H]** hipótesis · **[C]** propuesta creativa
· **[A]** requiere aprobación · **[P]** pendiente.

## 1. Concepto visual

**Autoridad editorial contemporánea, dirigida.** La página es el "corte de
director" de Lucas: su historia y su método editados con intención. **[C]**

Tres capas:

| Capa | Cómo se expresa | Dónde |
| --- | --- | --- |
| Elegancia clásica | Intertítulos con serifa, créditos, ficha técnica, invitación sellada | Titulares, S5, S9, sello |
| Dirección cinematográfica | Encuadres panorámicos, luz lateral, penumbra, ritmo de escenas | Fotografía, S1, S3 |
| Tecnología contemporánea | Formato que cambia de panorámica a vertical, progreso con el scroll, estados precisos | S1, S3, formulario |

**Lo que lo diferencia de una "landing premium" genérica:** el lujo no está en
el dorado ni en los materiales, sino en la **gramática de la dirección**:
encuadre, montaje, subtítulo, créditos. Eso es de Lucas porque su profesión se
llama así. **[V]**

## 2. Paleta

| Nombre | Hex | Rol | Contraste sobre Sala |
| --- | --- | --- | --- |
| **Sala** | `#0E0D0B` | Fondo base: negro cálido de sala de cine | — |
| **Antracita** | `#171613` | Superficies (formulario, tarjetas, nav con scroll) | — |
| **Grafito** | `#22201C` | Superficie elevada, bordes visibles | — |
| **Marfil** | `#EDE7DC` | Texto principal y botón primario | 15,78:1 |
| **Ceniza** | `#A8A296` | Texto secundario | 7,65:1 |
| **Humo** | `#7C776E` | **Solo bordes y separadores** (no para texto: 4,37:1) | 4,37:1 |
| **Champán** | `#B49B6C` | Acento: dorado envejecido desaturado | 7,26:1 |
| **Papel** | `#E8E1D3` | Solo la tarjeta de invitación (S4) y el sello en /gracias | — |
| **Tinta** | `#16130F` | Texto sobre Papel (14,23:1) | — |
| **Tinta suave** | `#5A5247` | Texto secundario sobre Papel (5,91:1) | — |

Contrastes calculados con la fórmula WCAG 2.x. **Champán no se usa como texto
sobre Papel** (2,06:1): ahí solo vale como línea decorativa.

### Regla del dorado (Champán)

Se usa **solo** en:

1. La línea de progreso tipo timecode (1 px).
2. Los números de escena del guion (`ESC. 03`) y los pasos de ingreso.
3. Los filetes editoriales: línea superior de los pilares de CLASE, línea de
   pasos y separadores de 1 px.
4. Los detalles de interacción: subrayado del enlace en hover y flecha del
   CTA.
5. La sombra cálida del relieve del sello (reflejo, no relleno).

**Nunca** en rellenos de botones, degradados metálicos, iconos ni fondos. Si
en una pantalla hay más de tres elementos champán, sobra uno.

**Botón primario:** fondo **Marfil** con texto **Tinta**. Tiene máximo
contraste y es sobrio. El hover desplaza la flecha y aparece un subrayado
champán. Así el CTA es lo más luminoso de la pantalla **sin ser dorado**.

## 3. Tipografía

### Evaluación de Instrument Serif + Manrope

| Criterio | Evaluación |
| --- | --- |
| Legibilidad | Instrument Serif: excelente a partir de 28 px. Por debajo de 24 px pierde nitidez en pantallas de baja densidad → **nunca** en cuerpo ni en UI. Manrope: muy legible desde 14 px |
| Escala | Instrument Serif tiene **un solo peso** (400) más itálica: la jerarquía se construye con **tamaño, itálica y aire**, que es justamente lo editorial |
| Contraste | Serif de trazo fino sobre negro: necesita tamaño y un marfil cálido, no blanco puro (evita el halo) |
| Coherencia con Lucas | Alta con su faceta editorial (retratos en blanco y negro, blazer) **[V]** |
| Coherencia con CLASE | Media. El monograma "C" de CLASE es serif **[V]** y se conecta, pero su voz de vallas es grotesca pesada en mayúsculas **[V]** → se resuelve con **Manrope 800 en mayúsculas** en S5 |
| Compatibilidad con el Figma | Alta: el Figma combina serif display con sans liviana |
| Rendimiento | Google Fonts vía `next/font` (autoalojadas, sin petición externa): Instrument Serif regular ~35 KB + itálica ~35 KB; Manrope variable ~45 KB (latin) |
| Mobile | Titulares de hasta 4 líneas a 360 px con `clamp`; nunca más de 5 |

**Veredicto: se aprueba la pareja con un ajuste.** Respecto del PROMPT 1 se
retira la propuesta de Archivo. El concepto cinematográfico hace que la
serif encaje mejor que entonces, y la voz de CLASE se resuelve con Manrope
800 sin sumar una cuarta familia. Se suma solo una **utilitaria monoespaciada**
para la gramática de guion.

### Sistema

| Rol | Familia | Uso | Tamaño (mobile → escritorio) | Interlineado / tracking |
| --- | --- | --- | --- | --- |
| Display XL (H1) | Instrument Serif 400 | Hero | `clamp(2.6rem, 1.2rem + 5.2vw, 6.5rem)` | 0,98 / −0,015em |
| Display L (H2) | Instrument Serif 400 | Titulares de sección | `clamp(2.1rem, 1.3rem + 3vw, 4.25rem)` | 1,02 / −0,01em |
| Cita | Instrument Serif *itálica* | Frases destacadas y énfasis de una o dos palabras | `clamp(1.75rem, 1.2rem + 2vw, 3rem)` | 1,15 |
| Manifiesto CLASE | Manrope 800 MAYÚSCULAS | Solo en S5 | `clamp(1.5rem, 1rem + 2vw, 2.75rem)` | 1,0 / −0,01em |
| Subtítulo de reel | Manrope 700 | Línea de subtítulo del hero | `clamp(1.05rem, 0.9rem + 0.6vw, 1.5rem)` | 1,3 |
| Lead | Manrope 400 | Bajadas | 1,1875 → 1,3125 rem | 1,55 |
| Cuerpo | Manrope 400 | Párrafos (máx. 62 caracteres) | 1,0625 → 1,125 rem | 1,65 |
| UI | Manrope 600 | Botones, enlaces, labels | 1 rem (inputs ≥ 16 px, regla 9) | +0,01em |
| Guion / timecode | **Courier Prime** 400 MAYÚSCULAS | Encabezados de escena, línea superior del hero, fechas del Archivo, etiquetas de la ficha | 0,8125 rem (13 px) | +0,06em |

**Por qué Courier Prime [C]:** es una Courier rediseñada para **guiones
cinematográficos** y está en Google Fonts. Es la tipografía del oficio que
la landing cuenta. Se usa en piezas de menos de 6 palabras, solo regular, sin
precarga (~25 KB). Alternativa sin descarga: `ui-monospace` del sistema, con
el costo de que varía entre sistemas.

**Carga:** `next/font/google` en el `layout.tsx` de la landing (no en el raíz,
regla 2). `display: swap`. Precarga de Instrument Serif regular y Manrope;
itálica y Courier Prime sin precarga. Subconjunto `latin` (incluye á é í ó ú
ñ ¿ ¡).

## 4. Fotografía

### Material existente **[V]** y qué sirve

| Material | Fuente | ¿Sirve? |
| --- | --- | --- |
| Retrato con traje negro y camisa blanca, fondo gris oscuro | Foto de perfil de `@lucas.foscaldi` | **Sí como referencia de estilo**. Hace falta el original en alta |
| Blazer cruzado gris topo con remera blanca, ventanal | Publicación de Instagram | **Sí** (S3), con el original |
| Blanco y negro en el escritorio con micrófono y softbox | Publicación de Instagram | **Sí** (S3), muy en línea con el concepto |
| Talking heads en el penthouse con vista a la ciudad | Reels y YouTube | **Solo fotogramas en alta** si existe el archivo de cámara; capturas de video no |
| Cena privada y torneo de CLASE | Reels de `@clase.hq` | **Sí** (S5, S6), con autorización de quienes aparecen **[A]** |
| Relojes, autos, villas | Instagram personal antiguo | **No**: el lujo no es el eje |

Todo requiere **autorización y archivos originales** **[P]**. No se usan
capturas de Instagram ni fotos de stock como si fueran Lucas.

### Sesión propuesta **[C]**

**Dirección:** retrato cinematográfico de bajo contraste ambiental y luz
lateral motivada (ventana o práctica), con negros cálidos, piel natural, sin
retoque plástico y grano fino real.

| Toma | Encuadre | Luz | Vestuario | Uso |
| --- | --- | --- | --- | --- |
| 1. Apertura panorámica | Plano medio, Lucas en el tercio derecho, dos tercios de aire a la izquierda (para el H1). Proporción 2,39:1 | Hora azul en el penthouse: ciudad desenfocada detrás y una luz suave lateral desde la derecha | Saco oscuro sin corbata o tejido negro de cuello alto | S1 escritorio |
| 2. Apertura vertical | Plano medio-corto 9:16, rostro en el tercio superior y aire abajo para el texto | La misma escena; **toma propia**, no un recorte | Igual | S1 mobile |
| 3. Trabajo | Manos sobre cuaderno o guion impreso, monitor fuera de foco | Práctica cálida de escritorio, de noche | Camisa | S3 |
| 4. Retrato blanco y negro | Perfil tres cuartos, fondo neutro | Clave baja, Rembrandt | Blazer topo (ya es suyo) | S3 |
| 5. Llamada con clientes | Plano por encima del hombro a la pantalla (sin datos de clientes visibles) | Luz de pantalla + ambiente | Casual oscuro | S3 |
| 6. Comunidad | Documental real en un encuentro de CLASE, sin poses | Luz del lugar | — | S5, S6 |
| 7. El sello | Macro del lacre negro con la "C" sobre papel marfil, con dos ángulos | Luz rasante lateral (marca el relieve) | — | S4, /gracias |

**Tratamiento común:** curva con negros levantados a ~#0E0D0B (para que la
foto se funda con Sala), saturación −10 % y grano 2-3 % horneado en la
exportación. Exportar en AVIF/WebP con `next/image`.

**Evitar:** fondos de estudio infinito blanco (no casan con la sala oscura),
contrapicados de poder, poses de "gurú", relojes en primer plano, efectos de
duotono que lo vuelvan irreconocible.

## 5. Composición

- **Grilla:** 12 columnas en escritorio (contenedor `max-w-page` de 72 rem),
  4 en mobile con márgenes de 16-20 px (`px-gutter`).
- **Asimetría con regla:** los titulares arrancan en la columna 1 y el texto
  corrido en la 7 (escritorio). Así se crea una diagonal de lectura y no se
  centra todo.
- **Ritmo:** secciones de altura desigual. Los tres momentos (S1, S3, S4)
  tienen más aire (`py-section` × 1,5); el resto, el estándar.
- **Un solo bloque claro:** la tarjeta Papel de S4. Es la "luz que se
  enciende" cuando aparece CLASE.

Esquema de escritorio:

```
┌──────────────────────────────────────────────────────────────┐
│ Lucas Foscaldi                 Historia Enfoque CLASE [Aplicar]│
├──────────────────────────────────────────────────────────────┤
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│ ← franja Sala (letterbox)
│ LUCAS FOSCALDI — DIRECTOR DE MARCA PERSONAL      ░░░░░░░░░░░ │
│ Detrás de cada marca                             ░░ LUCAS ░░ │
│ que vende, hay alguien                           ░░░░░░░░░░░ │
│ que la dirige.                                   ░░░░░░░░░░░ │
│ No es una agencia. No es un editor. Es quien dirige.         │ ← subtítulo
│ [Conocer CLASE →]  Ver su historia                           │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
└──────────────────────────────────────────────────────────────┘

S3 El guion
┌───────────────────────┬──────────────────────────────────────┐
│  ┌─────────────────┐  │ ESC. 01  INT. ESTUDIO CONTABLE — DÍA │ ← activa (marfil)
│  │   fotograma     │  │ Universidad de día, oficina…         │
│  │   (sticky,      │  │                                      │
│  │   cambia por    │  │ ESC. 02  INT. HABITACIÓN — NOCHE     │ ← ceniza
│  │   escena)       │  │ A los 21 perdió…                     │
│  └─────────────────┘  │ ┊                                     │ ← línea champán que avanza
└───────────────────────┴──────────────────────────────────────┘

S4 → S5
                   Hoy todo dueño de negocio…
          ┌────────────────────────────────────────┐
          │                 ( C )                  │ ← sello de lacre negro
          │                 CLASE                  │   (Papel #E8E1D3)
          │   Una invitación a una profesión nueva.│
          └────────────────────────────────────────┘
```

Mobile (S1):

```
┌──────────────┐
│ L. Foscaldi [Aplicar]
│░░░░░░░░░░░░░░│
│░░  LUCAS  ░░░│  foto 9:16 a pantalla completa
│░░░░░░░░░░░░░░│
│ DIRECTOR DE  │
│ Detrás de    │
│ cada marca…  │  H1 en el tercio inferior
│ No es una…   │  subtítulo
│[Conocer CLASE]│
└──────────────┘
```

## 6. Recursos gráficos

| Recurso | Descripción | Etiqueta |
| --- | --- | --- |
| Letterbox | Franjas Sala arriba y abajo del fotograma del hero en escritorio (es el propio encuadre 2,39:1, no un borde agregado) | [C] |
| Encabezado de escena | `ESC. 0N` en Champán + slugline en Ceniza, Courier Prime | [C] |
| Filete | Línea de 1 px Champán al 60 %, que se dibuja una vez (técnica de Pilar) | [C] |
| Sello | Lacre negro con la "C" oficial de CLASE, fotografiado | [C] + [P] logo |
| Ficha técnica | Pares etiqueta/valor alineados como créditos | [C] |
| Grano | Textura de ruido al 3 % sobre Sala (PNG de 128 px en mosaico, `pointer-events: none`) para que el negro no se vea plano | [C] |
| Wordmark de CLASE | El **oficial** (SVG). No se redibuja | [P] |

**Nada de:** iconos decorativos, emojis, mallas onduladas, partículas,
cursores custom ni glassmorphism (salvo la nav: antracita al 80 % con
desenfoque de 12 px).

## 7. Experiencia narrativa e interacciones

**Tres momentos memorables. El resto, quietud.**

| # | Momento | Técnica | Duración | Reduced motion | Sin JS |
| --- | --- | --- | --- | --- | --- |
| 1 | Subtítulo del hero, palabra por palabra | CSS `@keyframes` con `animation-delay` escalonado por palabra (`--i`) | ~700 ms en total, una vez | Visible de inmediato | Visible |
| 2 | El guion: escena activa + foto sticky + línea de progreso | IntersectionObserver (escena activa, línea central del viewport) + `position: sticky` + `animation-timeline: view()` para la línea | Fundido de 400 ms por cambio | Sin fundidos; la escena activa solo cambia de color; línea completa | Todas las escenas en marfil, primera foto fija |
| 3 | El sello se imprime | `Reveal` de la plantilla + clase CSS: `scale(1.12)` → `1`, sombra de difusa a asentada, `cubic-bezier(.2,.9,.3,1.2)` | 450 ms, una vez | Sello estático | Sello estático |

**Microinteracciones (sobrias):**

- **Botón primario:** en hover y foco, la flecha se desplaza 4 px y aparece un
  subrayado champán que se dibuja de izquierda a derecha (200 ms).
- **Enlaces:** subrayado fino que se engrosa en hover.
- **Foco de teclado:** contorno Marfil de 2 px con 3 px de separación, siempre
  visible con `:focus-visible`.
- **Campos:** borde Humo → Ceniza en hover → Marfil en foco. Error con borde
  y texto en un rojo legible sobre Antracita (definir en tokens, ≥ 4,5:1),
  más `aria-invalid` y `aria-describedby`.
- **Acordeón:** `<details>` nativo, con un signo + que rota 45° (CSS).
- **Línea timecode:** `animation-timeline: scroll(root)` dentro de
  `@supports`. Sin soporte, no se muestra.
- **Nav:** cambia a fondo antracita translúcido tras 80 px de scroll.

**Relación visual Lucas → CLASE:**

| | Lucas (S1-S3) | Transición (S4) | CLASE (S5-S7) |
| --- | --- | --- | --- |
| Luz | Penumbra cinematográfica | Se enciende una superficie Papel | Sala con más aire y estructura |
| Tipografía | Serif dominante | Serif + "CLASE" | Manrope 800 en mayúsculas convive con la serif |
| Símbolo | Encabezados de escena | El sello con la "C" | El monograma reaparece como firma pequeña |

Mismo sistema de color y de grilla: **no parecen dos marcas desconectadas**,
sino una persona que da origen a una institución.

**Descartado por diseño:** bloqueo de scroll, secuencias de más de 1 s,
contenido escondido tras una interacción, animaciones infinitas, parallax
pesado y carruseles automáticos.

## 8. Mobile como experiencia propia

| Escritorio | Mobile | Por qué |
| --- | --- | --- |
| Hero panorámico 2,39:1 | Hero vertical 9:16 a `100svh` con una toma propia | Es su formato de reels; ocupa la pantalla con intención |
| Foto sticky en El guion | Columna fina sticky con la línea de tiempo; 1 o 2 fotos intercaladas | Una foto sticky robaría la mitad de una pantalla chica |
| Pasos de ingreso horizontales | Lista vertical compacta | Lectura natural con el pulgar |
| CTA en la nav | **Barra inferior fija "Aplicar a CLASE"** después del hero, oculta mientras el formulario está en pantalla; respeta `safe-area-inset-bottom` | El CTA siempre a mano sin tapar el formulario |
| Tres pilares en columnas | Apilados, con la línea champán a la izquierda | Lectura vertical |
| Subtítulo animado | Igual, en un renglón o dos | Es barato y es la firma |
| Sello: 450 ms | 350 ms | Más ágil |

Verificación obligatoria: 360, 375, 390 y 430 px sin scroll horizontal.

## 9. Plan técnico (entregable H)

### Estructura (al recibir COMENZAR DISEÑO)

1. Retirar `src/app/page.tsx` (pantalla provisional) y ejecutar
   `npm run new:landing -- lucas-foscaldi --root` → `src/app/(lucas-foscaldi)/`.
2. Componer la landing con esta estructura:

```
src/app/(lucas-foscaldi)/
  layout.tsx            fuentes (next/font), clase de ámbito .lp-lucas-foscaldi, metadata
  page.tsx              compone S0–S9
  content.ts            todo el copy (S0–S9) y los datos de la ficha técnica
  landing.css           tokens propios del ámbito + @layer components
  _sections/            Apertura, Enfoque, Guion, Oportunidad, Clase, Archivo,
                        Solicitud, Preguntas, Creditos
  _components/          Navegacion (+ CTA inferior mobile), Subtitulo,
                        Escena (+ useEscenaActiva), FotogramaSticky, Sello,
                        FichaTecnica, PasosIngreso, SolicitudForm,
                        VideoFachada, LineaTimecode
  _assets/              fotos (originales autorizados), sello.webp, grano.png
  gracias/page.tsx      confirmación con sello (noindex, sin conversiones)
```

### Reutilizar de la plantilla

| Recurso | Para qué |
| --- | --- |
| `Container` | Grilla y márgenes |
| `Reveal` (IntersectionObserver + CSS) | Apariciones y sello; **nunca en el hero** (LCP) |
| `useLeadForm` + `/api/leads` + `schema.ts` | Formulario (ver extensión abajo) |
| `trackLead` + `event_id` | Conversión una sola vez, antes de navegar (regla 8); inactiva sin IDs |
| `AttributionCapture` | UTM y click IDs → lead |
| `seo.ts` (`pageMetadata`, `noindexMetadata`) | Metadata y /gracias en noindex |
| `PUBLISHED_LANDINGS` | Publicar solo el día del lanzamiento |
| `Dialog` | **No se usa** (sin modal) |

### Cambio al núcleo (justificado, a aprobar)

`schema.ts` hoy valida `name`, `email`, `phone` y `consent`. El formulario de
CLASE necesita **campos de calificación opcionales**: `instagram`, `etapa`
(lista cerrada) y `mensaje` (máx. 280 caracteres).

**Propuesta:** extender el núcleo de forma **genérica**, con un objeto
`answers` validado contra una lista blanca declarada por cada landing (claves,
tipo y longitud máxima). El servidor lo revalida y lo reenvía plano al webhook.
Se documenta en `ARCHITECTURE.md` y se cubre en `smoke.mjs`. **No se hace sin
aprobación.**

### Sistema visual en código

- Los tokens de la landing (Sala, Antracita, Marfil, Champán, Papel…) se
  redefinen **dentro de `.lp-lucas-foscaldi`** en `landing.css`, sobre los
  nombres semánticos de `theme.css` (`--color-background`,
  `--color-foreground`, `--color-accent`…). El núcleo sigue neutro.
- Los colores extra (`--color-champan`, `--color-papel`, `--color-tinta`)
  se declaran como tokens propios de la landing.
- Las clases de Tailwind son **siempre strings estáticos** (regla 1).

### Animaciones

- **Sin GSAP ni framer-motion.** Los tres momentos se resuelven con CSS + un
  IntersectionObserver (hook de unos 30 líneas) + `position: sticky`.
  Justificación: GSAP + ScrollTrigger suman ~60 KB min+gz y framer-motion,
  ~35 KB. La plantilla ya resuelve las apariciones sin librería.
- **Scroll-driven animations** (`animation-timeline`) solo como mejora
  progresiva dentro de `@supports (animation-timeline: view())`.
- Todo efecto respeta `prefers-reduced-motion` y funciona sin JS (estado
  final visible).
- Solo se animan `opacity` y `transform`. `will-change` solo durante la
  animación.

### Rendimiento

| Recurso | Presupuesto / técnica |
| --- | --- |
| LCP | Foto del hero: `getImageProps` + `<picture>` (regla 4), `fetchPriority="high"`, `loading="eager"`, ≤ 180 KB AVIF en escritorio y ≤ 110 KB en mobile. El H1 no se anima |
| CLS | Todas las imágenes con dimensiones; fuentes con `next/font` (métricas ajustadas) |
| INP | JS propio < 10 KB; el formulario es el único componente con estado |
| Fuentes | ~140 KB en total, 2 precargadas |
| Imágenes | AVIF/WebP, `sizes` correctos, `loading="lazy"` fuera del primer pliegue; `images.qualities` ampliado solo si el hero lo requiere (por ejemplo, 85) |
| Video | Ningún video en la carga inicial. Fachada de YouTube: imagen estática y el reproductor se carga al hacer clic |
| Terceros | Ninguno hasta autorizar el tracking (consentimiento obligatorio) |

### Herramientas

Nada nuevo. Next 16.4.6, React 19, Tailwind 4 y `next/font`. Para el sello, una
foto o un render externo exportado a WebP.

### Validaciones (Definition of Done)

1. `npm run check` (lint + typecheck + build) y `npm run smoke`.
2. Capturas a 1440, 1024, 390 y 360 px de `/` y `/gracias`.
3. Sin scroll horizontal entre 360 y 430 px.
4. `prefers-reduced-motion` activado: todo visible y sin animación.
5. Teclado: recorrido completo, foco visible y formulario operable.
6. Un `<h1>`, `<label>` en cada campo y errores accesibles (regla 10).
7. Lighthouse en el preview de Vercel (cuando se autorice): LCP < 2,5 s en
   mobile y CLS < 0,1.
8. Formulario: con el destino vacío responde 503 y muestra el mensaje
   correcto (nunca un éxito falso); con un webhook de prueba local, entrega una
   sola vez.
