# Brief creativo: Landing Lucas Foscaldi + CLASE

Estado: **propuesta para aprobación** (PROMPT 2, 2026-11-20). No hay nada
implementado. La implementación empieza con la orden **COMENZAR DISEÑO**.

Documentos hermanos:

- `docs/COPY_LUCAS_FOSCALDI_DRAFT.md`: copy completo en borrador.
- `docs/DESIGN_DIRECTION_LUCAS_FOSCALDI.md`: sistema visual, interacciones y
  plan técnico.
- `docs/CONVERSION_STRATEGY_CLASE_HQ.md`: recorrido, CTA y captación.
- `docs/RESEARCH_LUCAS_FOSCALDI.md`: la investigación de origen (PROMPT 1).

## Convención de etiquetas

| Etiqueta | Significado |
| --- | --- |
| **[V]** | Hecho verificado en una fuente pública (ver RESEARCH) |
| **[H]** | Hipótesis: interpretación razonable, a confirmar |
| **[C]** | Propuesta creativa nueva para esta landing |
| **[A]** | Afirmación que Lucas debe aprobar antes de publicarse |
| **[P]** | Dato pendiente: falta información para completarlo |

---

## 0. Decisiones tomadas (2026-11-20)

Respuestas de la agencia a las preguntas del PROMPT 2:

| Tema | Decisión |
| --- | --- |
| Dirección creativa "Corte de Director", paleta y regla del dorado | **Aprobada** |
| Tipografías: Instrument Serif + Manrope + Courier Prime (utilitaria) | **Aprobadas** |
| Tres momentos (subtítulo del hero, El guion, sello) y descartes | **Aprobados** |
| H1 | **Opción A**: "Detrás de cada marca que vende, hay alguien que la dirige." |
| Afirmaciones [A] del copy (relato, escena de la estafa, países de clientes, Archivo) | **Aprobadas por Lucas** (vía la agencia). Adidas sigue omitido hasta que haya material que lo respalde |
| Audiencia | Aspirantes a Director de Marca Personal |
| Mercado | **Argentina** (`es_AR`, `AR`, voseo) |
| Captación | Formulario propio + Instagram de CLASE como alternativa. WhatsApp **obligatorio** |
| Enlace secundario para dueños de negocio | **Sí**. El destino definitivo está pendiente; en la beta lleva al Instagram de Lucas |
| Oferta de CLASE | **No definida**. Se construye una **beta completa** (ver abajo) |
| Fotos | Las hay, pero se cargan después: en la beta van **imágenes provisionales** |
| Logo oficial de CLASE | No entregado todavía: provisional en la beta |
| `next` 16.4.6 | **Actualizado** (0 vulnerabilidades en producción) |

### Reglas de la beta mientras falten datos

1. **Ficha técnica:** solo se muestra la fila confirmada ("Acceso: por
   solicitud"). Las demás filas existen en `content.ts` pero no se renderizan
   mientras estén vacías.
2. **Preguntas frecuentes:** solo se publican las que tienen respuesta
   aprobada (por ahora, la de garantías y la del proceso). El resto queda
   oculto hasta que Lucas las responda.
3. **Formulario:** funciona de punta a punta, pero sin destino responde 503 y
   deriva a `@clase.hq`. Nunca muestra un éxito falso.
4. **Fotos provisionales:** bloques en Antracita/Grafito con la proporción
   exacta de cada toma y la etiqueta "Foto provisional". **Nunca** stock ni
   fotos de sus redes. Se reemplazan en `_assets/` sin tocar el layout.
5. **Sello y monograma provisionales:** sello construido en SVG con una "C"
   en Instrument Serif. Se reemplaza por la "C" oficial (vector) y, si se
   consigue, por la foto del lacre real.
6. La beta **no se publica ni se indexa**: noindex por defecto y sin
   `PUBLISHED_LANDINGS`.

## 1. Objetivo

**Confirmado por la agencia:** presentar a Lucas Foscaldi, construir autoridad
alrededor de su marca personal y captar personas interesadas en CLASE.

**Principio rector:** Lucas es la autoridad que conecta con el visitante.
CLASE es la oportunidad hacia la que se dirige ese interés.

La página tiene **un solo trabajo**: que una persona que llega por el
contenido de Lucas entienda qué es un Director de Marca Personal, por qué él
es creíble para enseñarlo y qué es CLASE, y que **envíe su solicitud**.

## 2. Diagnóstico de marca (entregable A)

### Cómo representar a Lucas

- **[V]** Es un emprendedor joven, argentino, hecho a sí mismo. Construyó un
  rol con nombre propio, "Director de Marca Personal": lidera el marketing en
  redes de dueños de negocio y cobra por impacto, no por horas.
- **[V]** Su autoridad se apoya en tres cosas: su **historia** (fracasos,
  pérdida total, reconstrucción), sus **clientes** (casos que muestra en
  video) y su **método** (ecosistema de contenido: interés, afinidad,
  autoridad).
- **[V]** Su imagen es aspiracional y cuidada (blazer, blanco y negro,
  penthouse, ventanales). Su voz es **cercana, rioplatense y directa**, no
  corporativa.
- **[H]** El riesgo de una landing "de lujo" es **separarlo de su propia voz**.
  La landing debe verse como su mejor versión editorial, pero hablar como él:
  frases cortas, concretas y sin solemnidad.

**Síntesis:** autoridad que se ganó haciendo, contada con criterio. Ni gurú
ni ejecutivo: **un director**.

### Cómo representar a CLASE

- **[V]** Es la empresa educativa de Lucas, lanzada en octubre de 2026. Forma
  Directores de Marca Personal en marketing, contenido e IA, con acceso **por
  aplicación**, comunidad privada y encuentros presenciales. Sus pilares,
  según su bio, son **educación, conexiones y negocios**.
- **[V]** Su identidad es monocroma, con un monograma "C" con serifa, un
  wordmark sans ancho y vallas con grotesca pesada en mayúsculas. El tono es
  de manifiesto.
- **[H]** CLASE es la **institución** y Lucas, la **persona**. La landing
  tiene que mostrar la evolución de una a la otra: la historia de Lucas
  desemboca en CLASE.

### Lo que la landing NO debe ser

- Una página de "ganá USD 10.000 al mes". Lucas usa esas cifras en YouTube,
  pero aquí no se publican sin aprobación ni respaldo.
- Una página de mentoría de lujo genérica en dorado y negro, como la del
  Figma de referencia.
- Una biografía larga sin un destino comercial claro.

## 3. Análisis de referencias (entregable B)

### Referencia 1: landing no utilizada de Pilar (técnica)

Ruta: `D:\Landings - Copy\Landing no utilizada - Pilar`. Se inspeccionó en
modo lectura, sin ejecutarla ni modificarla. Next 16.2.9, `framer-motion`,
`gsap` + ScrollTrigger, Tailwind 4.

**[V] Contexto importante:** su propio documento de diseño declara que la
landing replica sección por sección una landing ajena ("LeadsMastery"), con
la paleta de Pilar. Incluye además **escasez artificial** ("quedan 37
entradas", un número fijo en el código) y una cuenta regresiva. Por eso la
usamos **solo como fuente de técnica**, nunca de estructura ni de estética.

| Recurso de Pilar | Cómo está hecho | Decisión para Lucas |
| --- | --- | --- |
| Aparición al hacer scroll | `framer-motion` con `whileInView`, una vez | **Reinterpretar sin la librería**: la plantilla ya tiene `Reveal` (IntersectionObserver + CSS) |
| Trazos que se dibujan solos | SVG con `stroke-dashoffset` activado por IntersectionObserver; solo decorativo, sin información | **Aprovechar** para las líneas editoriales finas en champán (proceso de ingreso, separadores del guion) |
| Tubo que se llena con el scroll | GSAP ScrollTrigger con avance suavizado; en mobile, columna `sticky`; con reduced-motion aparece lleno | **Aprovechar la idea, no la herramienta**: progreso por scroll con CSS scroll-driven animations y `sticky` en "El guion". Sin GSAP |
| Columna sticky en mobile | Grid de dos columnas con la celda sticky del mismo alto que la lista | **Aprovechar** el patrón para la línea de tiempo del guion en mobile |
| Destellos que recorren un trazo | `stroke-dasharray` animado en bucle infinito | **Descartar**: brillo constante, se ve "metálico artificial" |
| Botón que "respira" | Animación infinita | **Descartar**: urgencia visual sin motivo |
| Marquee gigante | CSS `translate` en bucle | **Descartar**: ruido y firma visual de Pilar |
| Carrusel automático | `requestAnimationFrame`, pausa con hover, arrastre táctil | **Descartar**: el contenido que se mueve solo perjudica la lectura y la accesibilidad |
| Entradas 3D flotantes | Componentes con rotación y foto | **Descartar**: metáfora de evento, ajena a Lucas |
| Palabra gigante desenfocada de fondo | `filter: blur()` | **Descartar**: coste de render en mobile, decorativo |
| Barra superior con cuenta regresiva | Componente fijo | **Descartar**: no hay evento ni fecha confirmada |
| Escasez ("quedan N") | Constante editable | **Prohibido**: urgencia artificial |
| Modal de registro con marco SVG medido | ResizeObserver + SVG | **Descartar el modal**: el formulario va en la página. Con un modal se pierde contexto y se suma un paso |
| `prefers-reduced-motion` | Desactiva animaciones y deja el estado final | **Adoptar como regla** en todos los efectos |

### Referencia 2: Figma "Campanha CNP01" (dirección artística)

Prototipo inspeccionado en el navegador: un solo frame de escritorio (1/1),
estático y **sin versión mobile**. Es la landing de una mentoría ajena,
"Cultura na Prática", publicada como "Preview Behance", con la firma de un
estudio en el pie. Un tramo de logos de marcas se vio solo parcialmente.

**Lo observado [V]:**

1. **Composición:** hero con texto a la izquierda y retrato a la derecha que
   se funde con el negro; secciones centradas con mucho aire; un único bloque
   claro (crema) que rompe el ritmo a mitad de página.
2. **Jerarquía tipográfica:** logotipo serif con itálica; títulos de sección
   en mayúsculas espaciadas y livianas; titulares grandes en sans liviana;
   cuerpo en sans regular. Contraste de escala marcado.
3. **Distribución:** alterna bloques de una columna centrada con grillas de
   tarjetas. Proceso de ingreso por pasos ("você está aqui": esta página,
   aplicación, reunión, onboarding).
4. **Espacio negativo:** generoso entre secciones; tarjetas con aire interno.
5. **Fondos y contraste:** negro cálido, marrones muy oscuros y una sección
   crema. Texto blanco cálido.
6. **Imágenes:** retratos de la mentora con fondo oscuro, luz cálida y
   recorte que se funde con el fondo.
7. **Texto e imagen:** texto superpuesto en zona oscura de la foto; bloque
   "quién es" con texto a la izquierda y retrato a la derecha.
8. **Botones:** píldoras con **degradado cobre metálico**; enlaces de
   WhatsApp en verde.
9. **Decoración:** mallas de líneas doradas onduladas, diagrama circular de
   pilares, nodos circulares de "problemas", bordes dorados finos en
   tarjetas.
10. **Sensación:** mentoría premium "ejecutiva". Formal, cálida y segura.
11. **Ritmo:** muchas secciones de peso similar, con un CTA repetido tras
    casi cada una.
12. **Responsive:** **no disponible** en el prototipo.

| Del Figma, **tomamos** | Del Figma, **evitamos** |
| --- | --- |
| Negro cálido y marfil, con contraste de escala tipográfica fuerte | Degradados cobre metálicos en botones (lo prohíbe también la regla del dorado) |
| Bordes finos dorados como detalle de tarjeta (muy sutiles) | Mallas onduladas doradas, diagramas circulares, iconos dorados |
| Retrato fundido con el fondo para integrar titular | Barra de "89% de vacantes ocupadas" y precios tachados (urgencia y anclaje artificial) |
| **Proceso de ingreso por pasos** ("estás acá"): reduce la incertidumbre antes de aplicar | Muro de logos y grilla de "invitados" (no hay equivalentes verificados) |
| Un solo bloque claro como pausa narrativa | CTA después de cada sección |
| Bloque de preguntas con un canal alternativo al lado | Tipografía y logotipo propietarios de la referencia |

## 4. Concepto creativo (entregable C, resumen)

### "Corte de Director"

Variante propuesta del concepto provisional *Autoridad editorial
contemporánea*. **[C]**

> El "corte de director" es la versión de una película que respeta la
> intención de quien la dirigió. Lucas se presenta como **Director**. La
> landing es su corte: su historia y su método, **editados con intención**.

Por qué es coherente:

- **[V]** El nombre de su profesión es "Director". Escribe guiones para
  clientes (lo cuenta en uno de sus videos), trabaja con editores y
  filmmakers y sus reels usan **subtítulos** grandes.
- **[V]** Su contenido es storytelling en primera persona.
- **[C]** El cine aporta los tres lenguajes del brief. La elegancia clásica
  son los intertítulos con serifa, los créditos y la ficha técnica; la
  dirección cinematográfica son el encuadre, la luz y el ritmo de escenas; y
  la tecnología contemporánea es que el formato cambia de panorámica (YouTube)
  a vertical (reels) según la pantalla.

**Regla de oro:** el cine es una **gramática tipográfica** y de encuadre,
**nunca un disfraz**. Nada de claquetas dibujadas, bordes de película, rollos,
cuentas regresivas de proyector ni pochoclo.

**CLASE dentro del concepto:** cuando la historia de Lucas llega al presente,
la página pasa de la sala oscura a **una invitación** (tarjeta marfil) cerrada
con un **sello de lacre negro con la "C" de CLASE**. La persona se convierte en
institución; el relato se convierte en propuesta.

Detalle completo en `DESIGN_DIRECTION_LUCAS_FOSCALDI.md`.

## 5. Tres ideas diferenciadoras (entregable D)

### Idea 1: "Plano de apertura" (formato que cambia + subtítulo). **Implementar**

- **Objetivo:** que en los primeros 3 segundos se entienda quién es Lucas y
  que la pieza se vea "dirigida".
- **Significado:** en escritorio, el hero es un **fotograma panorámico**
  (proporción de cine). En mobile, el mismo plano se convierte en **vertical
  9:16**, el formato de sus reels. Bajo el titular aparece una línea en estilo
  **subtítulo de reel** (sans bold, marfil), su firma audiovisual real.
- **Experiencia:** el titular y la foto aparecen de inmediato (son el LCP y no
  se animan). Solo la línea de subtítulo entra palabra por palabra en unos
  700 ms, una vez. Sin bloqueo ni espera.
- **Coherencia:** **[V]** YouTube largo + reels con subtítulos son sus dos
  formatos.
- **Viabilidad técnica:** `getImageProps` + `<picture>` con dos encuadres
  (panorámico y vertical) es la regla 4 de `AGENTS.md`. El subtítulo es
  texto real con CSS y retrasos escalonados. Cero dependencias.
- **Rendimiento:** una sola imagen descargada según el breakpoint, con
  `fetchPriority="high"`. Animación solo de `opacity` y `transform`.
- **Mobile:** es justamente donde el concepto brilla: hero a pantalla
  completa en 9:16, con el titular abajo y el CTA visible sin scroll.
- **Requiere:** dos tomas reales (no un recorte de la misma foto) **[P]**.

### Idea 2: "El guion" (trayectoria en escenas). **Implementar**

- **Objetivo:** construir autoridad con su historia verificable sin que sea
  una biografía larga.
- **Significado:** cada etapa se presenta con un **encabezado de escena de
  guion** (`INT. ESTUDIO CONTABLE, PUERTO MADERO — DÍA`) en tipografía
  monoespaciada, seguido de 2 o 3 líneas. Su historia contada en el formato
  que él vende: guiones.
- **Experiencia (escritorio):** columna izquierda **sticky** con un fotograma
  que cambia de imagen según la escena activa (fundido de 400 ms). La escena
  activa queda en marfil y las demás en ceniza. Una línea fina champán avanza
  con la lectura.
- **Coherencia:** **[V]** el relato sale de su video autobiográfico. Cada
  escena es **[A]**.
- **Viabilidad técnica:** IntersectionObserver para la escena activa (un
  hook, menos de 1 KB) + `position: sticky`. Línea de progreso con
  `animation-timeline: view()` y respaldo estático.
- **Rendimiento:** imágenes `loading="lazy"`; solo cambian `opacity` y la
  clase activa.
- **Mobile:** sin columna sticky. Cada escena con su encabezado; 1 o 2
  fotografías intercaladas como mucho. La línea de tiempo queda a la izquierda
  como columna sticky angosta (patrón aprendido de Pilar). Si hay pocas fotos,
  el efecto se reduce a texto y no pierde sentido.

### Idea 3: "La invitación sellada" (sello de lacre). **Implementar, con condiciones**

- **Objetivo:** marcar el paso de Lucas a CLASE y darle a CLASE un momento
  propio y memorable.
- **Significado:** CLASE tiene acceso por solicitud, eventos privados y cenas
  **[V]**. Una invitación sellada expresa exactamente eso. El sello lleva el
  **monograma "C" oficial** de CLASE en **lacre negro** sobre una tarjeta
  **marfil** (el crema que CLASE ya usa en su carrusel **[V]**). No dice
  "certificado", "oficial" ni "aprobado": es el cierre de una carta, no un
  aval.
- **Experiencia:** al entrar en pantalla, la tarjeta sube y el sello "se
  imprime" una sola vez (escala de 1,12 a 1 con la sombra asentándose, unos
  450 ms). No hay que hacer clic para leer nada. El sello vuelve a aparecer
  **una sola vez más**, en la confirmación de la solicitud ("Solicitud
  enviada"), como cierre narrativo.
- **Coherencia:** une el monograma serif de CLASE, el monocromo y la
  exclusividad por solicitud, sin inventar nada.
- **Viabilidad técnica:** **recomendado fotografiar un sello real** (lacre y
  estampa de latón con la "C") y usarlo como WebP con transparencia. Es más
  auténtico y liviano que un 3D o un filtro SVG. Si no hay foto, un render
  pre-hecho.
- **Rendimiento:** una imagen de unos 40-60 KB con carga diferida y
  animación de `transform`.
- **Mobile:** la tarjeta ocupa el ancho con márgenes de 16 px y el sello queda
  centrado arriba. La misma animación, más corta.
- **Condiciones:** archivo vectorial oficial de la "C" **[P]** y aprobación
  de Lucas **[A]**. Si CLASE no quiere un sello, la alternativa es una
  **tarjeta de invitación sin sello**, con el monograma impreso en relieve
  seco (gofrado) mediante sombra interior.

### Ideas evaluadas y descartadas

| Idea | Por qué no |
| --- | --- |
| Intro con cuenta regresiva de proyector (3-2-1) | Demora la entrada; disfraz de cine |
| Hero en video a pantalla completa | Peso y LCP; además no hay material autorizado. Puede volver como video corto opcional en "Archivo" |
| Cursor personalizado o efecto "lente" | No aporta a la conversión; no existe en táctil |
| Carrusel de testimonios | No hay testimonios autorizados; además, contenido en movimiento |
| Malla dorada animada de fondo (del Figma) | Decoración sin significado; dorado excesivo |

### Detalles menores que acompañan (sin ser momentos)

- **Barra de progreso tipo timecode [C]:** una línea champán de 1 px arriba
  que avanza con el scroll (CSS scroll-driven; si el navegador no lo soporta,
  no aparece). Decorativa, `aria-hidden`.
- **Créditos finales [C]:** el pie se compone como créditos de cine
  ("Dirección: Lucas Foscaldi · Una iniciativa de CLASE"). Es texto plano, sin
  animación.

## 6. Mapa de secciones (entregable E)

Recorrido narrativo: **Lucas → su visión → su autoridad → la oportunidad →
CLASE → la acción**. CLASE se nombra ya en el hero y en la navegación; no se
esconde hasta el final.

El copy de cada sección está en `COPY_LUCAS_FOSCALDI_DRAFT.md` con el mismo
identificador (S0-S9).

```
S0 Navegación (sticky)       Lucas Foscaldi ........ Historia · Enfoque · CLASE · [Aplicar a CLASE]
S1 Plano de apertura         fotograma panorámico (escritorio) / 9:16 (mobile) + H1 + subtítulo + CTA
S2 Enfoque                   tesis grande + ecosistema (interés → afinidad → autoridad) + principios
S3 El guion                  foto sticky | escenas con encabezado de guion
S4 La oportunidad            el mercado necesita directores → la invitación sellada (transición)
S5 CLASE                     qué es · tres pilares · para quién · ficha técnica · CTA
S6 Archivo                   evidencias públicas: generación, eventos, podcasts
S7 Solicitud                 cómo se entra (pasos) + formulario
S8 Preguntas                 acordeón + canal alternativo (Instagram de CLASE)
S9 Créditos                  cierre + CTA final + pie como créditos
/gracias                     confirmación con sello + próximos pasos
```

### S0 · Navegación

- **Objetivo:** orientación y acceso permanente a la acción principal.
- **Composición:** barra fina. A la izquierda, "Lucas Foscaldi" en Instrument
  Serif. Enlaces de ancla y un botón marfil "Aplicar a CLASE". Fondo
  transparente sobre el hero y antracita translúcida al hacer scroll.
- **Efectos:** cambio de fondo con el scroll (CSS, sin JS si el navegador
  soporta scroll-driven; si no, un IntersectionObserver).
- **Responsive:** en mobile solo el nombre y el botón (sin menú
  hamburguesa: son tres anclas, no hace falta). Barra inferior fija con el
  CTA cuando el hero sale de pantalla, que se oculta mientras el formulario
  está visible.
- **CTA:** acceso directo para el tráfico caliente que llega desde Instagram.

### S1 · Plano de apertura (Lucas)

- **Objetivo:** identidad y relevancia en un vistazo.
- **Mensaje:** Lucas dirige marcas personales y hoy forma a otros para hacerlo
  en CLASE.
- **Composición (escritorio):** fotograma 2,39:1 a sangre con Lucas a la
  derecha en penumbra y espacio negativo a la izquierda. Arriba, una línea
  monoespaciada (`LUCAS FOSCALDI — DIRECTOR DE MARCA PERSONAL`). H1 grande en
  Instrument Serif. Línea de subtítulo. CTA primario y enlace secundario.
- **Composición (mobile):** 9:16 a altura de pantalla (`100svh`), con la foto
  vertical y el texto en el tercio inferior sobre un degradado.
- **Imágenes:** retrato horizontal cinematográfico + retrato vertical.
- **Efectos:** subtítulo palabra por palabra (Idea 1). Foto y H1 estáticos.
- **CTA:** primario "Conocer CLASE" (ancla a S5) y secundario "Ver su
  historia" (ancla a S3). No es "Aplicar" porque el visitante frío todavía no
  sabe qué es CLASE; la navegación sí ofrece "Aplicar" al tráfico caliente.

### S2 · Enfoque (su visión)

- **Objetivo:** explicar el rol y su forma de pensar.
- **Mensaje:** el contenido no se improvisa: se dirige. Un director cobra por
  impacto, trabaja con pocos clientes y conecta cada pieza con la venta.
- **Composición:** a la izquierda, titular grande. A la derecha, una
  secuencia numerada de **tres pasos reales de su método** (interés,
  afinidad, autoridad; aquí la numeración sí codifica un orden **[V]**).
  Debajo, tres principios en texto corrido, sin tarjetas.
- **Imágenes:** ninguna (respiro tipográfico).
- **Efectos:** `Reveal` sobrio. La línea de la secuencia se dibuja una vez
  (técnica de Pilar).
- **Responsive:** una columna y la secuencia vertical.
- **CTA:** ninguno (sección de comprensión).

### S3 · El guion (autoridad)

- **Objetivo:** credibilidad basada en trayectoria.
- **Mensaje:** antes de enseñar, lo hizo. Fracasó, lo perdió todo, vendió sin
  publicidad, dirigió negocios de otros.
- **Composición:** Idea 2. Seis escenas, como mucho.
- **Imágenes:** 3 o 4 fotogramas (oficina o setup, retrato en blanco y negro,
  trabajo con clientes, Buenos Aires de noche) **[P]**.
- **Efectos:** foto sticky, escena activa y línea de progreso.
- **Responsive:** ver Idea 2.
- **CTA:** al final, enlace de texto discreto "Cómo empezó CLASE ↓".

### S4 · La oportunidad + la invitación (transición)

- **Objetivo:** conectar con el visitante y pasar de Lucas a CLASE.
- **Mensaje:** los dueños de negocio saben que tienen que estar en redes,
  pero no quieren volverse expertos en contenido. Faltan personas formadas
  para dirigirlo. Los clientes de Lucas le pedían a alguien como él y no había
  a quién recomendar. Por eso nació CLASE. **[V]** según su relato, **[A]**
  para publicarlo.
- **Composición:** texto corto centrado sobre negro y, debajo, la **tarjeta
  marfil** con el sello (Idea 3). En la tarjeta: "CLASE" y una línea de
  invitación.
- **Efectos:** el sello se imprime, una vez.
- **Responsive:** la tarjeta ocupa el ancho; el sello queda arriba.
- **CTA:** ninguno; la tarjeta lleva visualmente a S5.

### S5 · CLASE

- **Objetivo:** explicar con claridad qué es, para quién y qué ofrece.
- **Mensaje:** CLASE forma Directores de Marca Personal y los conecta con
  negocios. Tiene tres pilares: educación, conexiones y negocios.
- **Composición:** cambio de registro hacia CLASE. Titulares de manifiesto
  en **Manrope 800 en mayúsculas** (eco de sus vallas) combinados con
  Instrument Serif. Tres pilares en columnas con línea superior champán.
  "Para quién es / para quién no es" en dos columnas. **Ficha técnica**
  (formato, duración, modalidad, próxima generación, acceso) como bloque tipo
  créditos. Solo se muestran los campos confirmados **[P]**.
- **Imágenes:** una foto documental de un encuentro de CLASE (cena o evento)
  **[P]**.
- **Efectos:** `Reveal` escalonado en los pilares. Nada más.
- **Responsive:** una columna. La ficha técnica pasa a una lista de pares
  etiqueta/valor.
- **CTA:** **CTA principal intermedio:** "Quiero aplicar" (ancla a S7).

### S6 · Archivo (respaldo)

- **Objetivo:** prueba verificable **sin testimonios inventados**.
- **Mensaje:** esto ya está pasando y está documentado en público.
- **Composición:** "Archivo" como hoja de contactos de fotógrafo: tres
  piezas reales, cada una con fecha y fuente.
  - Primera generación (octubre de 2026) **[V]**.
  - Encuentros presenciales: cena con estudiantes y torneo **[V]**.
  - Podcasts con Directores formados por Lucas (YouTube) **[V]**.

  Las conversaciones se cargan como **vista previa estática**; el reproductor
  de YouTube solo se carga al hacer clic, por privacidad y rendimiento.
- **Imágenes:** fotos de los eventos y miniaturas de los podcasts, con
  autorización de quienes aparecen **[A]**.
- **Efectos:** ninguno especial.
- **Responsive:** las piezas se apilan.
- **CTA:** ninguno.
- **Si no se autoriza nada:** la sección se omite. La landing no depende de
  ella.

### S7 · Solicitud (acción)

- **Objetivo:** convertir.
- **Mensaje:** así se entra a CLASE: un proceso claro, sin pagos en este paso.
- **Composición:** a la izquierda, los **pasos de ingreso** (estás acá →
  solicitud → conversación → decisión), unidos por una línea champán (la idea
  del Figma, reinterpretada). A la derecha, el **formulario** en una
  superficie antracita con borde fino. Detalle de campos en
  `CONVERSION_STRATEGY_CLASE_HQ.md`.
- **Efectos:** la línea de pasos se dibuja una vez. En el formulario, solo
  estados (foco, error, envío).
- **Responsive:** primero los pasos en vertical compacto y después el
  formulario a ancho completo. Campos de 16 px como mínimo.
- **CTA:** "Enviar solicitud".

### S8 · Preguntas

- **Objetivo:** resolver objeciones antes de que frenen la solicitud.
- **Composición:** acordeón nativo (`<details>`) y, al costado, un canal
  alternativo: "¿Preferís escribir? Instagram de CLASE" **[V]**.
- **Contenido:** solo respuestas confirmadas por Lucas **[P]**.
- **Responsive:** acordeón a ancho completo y el canal alternativo debajo.
- **CTA:** el enlace a Instagram, como secundario.

### S9 · Créditos (cierre)

- **Objetivo:** cierre editorial y última invitación.
- **Composición:** una frase grande en Instrument Serif, el CTA final y debajo
  los créditos (dirección, iniciativa, redes, privacidad, cookies).
- **Efectos:** ninguno; es quietud después del recorrido.
- **CTA:** "Aplicar a CLASE" (ancla a S7).

## 7. Supuestos explícitos (provisionales, no decisiones)

1. **Audiencia prioritaria:** aspirantes a Director de Marca Personal (el
   público de CLASE), no dueños de negocio. **[H]**
2. **Idioma y voz:** español rioplatense con voseo, como habla Lucas. **[H]**
3. **Mecanismo:** formulario de solicitud propio con un canal alternativo por
   Instagram. **[C]** (ver estrategia de conversión).
4. **Ruta:** la landing reemplaza la pantalla provisional en `/`
   (`new:landing --root`) cuando se ordene COMENZAR DISEÑO.
5. **Material:** se asume que habrá **sesión de fotos**. Si no, se trabaja
   con originales en alta de sus redes, con autorización.

## 8. Información pendiente (entregable I)

La lista priorizada está en el informe de entrega del PROMPT 2 y en la
sección 9 de `CONVERSION_STRATEGY_CLASE_HQ.md`.
