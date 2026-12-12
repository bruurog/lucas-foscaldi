# Estrategia de conversión: interesados en CLASE

Estado: **propuesta para aprobación** (PROMPT 2). No se activó ningún
formulario, destino, integración ni tracking.

Etiquetas: **[V]** verificado · **[H]** hipótesis · **[C]** propuesta
· **[A]** requiere aprobación · **[P]** pendiente.

## 1. Qué está confirmado

| Tema | Estado |
| --- | --- |
| Objetivo: presentar a Lucas y captar interesados en CLASE | **Confirmado por la agencia** |
| Acceso a CLASE por aplicación o proceso de selección | **[V]** bio de `@clase.hq` y video del 13-10-2026 |
| Canal actual de contacto: Instagram (DM a `@clase.hq` o a Lucas) | **[V]** descripciones de YouTube y CTA de reels |
| Palabras clave en comentarios ("podcast", "director") | **[V]** (automatización de DM) |
| Calendly "descubrimiento" | **[V]** enlazado en 2025-mar 2026 para el **servicio**, no para CLASE. No cargó el 20-11-2026 |
| Comunidad privada en Skool (`skool.com/clase`) | **[V]** |
| Formulario de aplicación público | **No existe** |
| Precio, duración, modalidad, fechas | **[P]** |

## 2. Opciones de captación evaluadas

| Opción | A favor | En contra | Veredicto |
| --- | --- | --- | --- |
| **A. Enlace directo a DM de Instagram** | Es el proceso actual; nada de fricción para quien viene de Instagram | No captura datos ni atribución; depende de que alguien responda a mano; peor en escritorio; no mide conversiones | **Canal secundario** |
| **B. Formulario de solicitud propio** (`/api/leads` → webhook) | Coherente con el acceso por aplicación; captura datos y atribución (UTM); permite calificar y medir; la plantilla ya lo resuelve sin éxitos falsos | Necesita un destino (CRM o planilla) y alguien que responda | **Recomendado como principal** |
| C. Agenda directa (Calendly) | Compromiso alto | Mucha fricción para tráfico frío; llena la agenda sin filtro | **Después** de la solicitud, si el proceso lo prevé |
| D. Lista de interesados | Útil si no hay generación abierta | Menor intención | **Variante de B** (mismo formulario, otro texto) |
| E. Acceso a un proceso existente (Skool) | — | El grupo es privado; no es un canal de captación | No aplica |

### Recomendación [C]

**Formulario de solicitud breve en la propia página (B) + Instagram como canal
alternativo visible (A).**

- Si hay **generación abierta** → "Solicitud de ingreso".
- Si **no** la hay → el mismo formulario cambia a "Lista de interesados para
  la próxima generación". Es un flag en `content.ts`, sin cambiar la
  estructura.

El destino del formulario (CRM, Go High Level, Google Sheets por webhook,
email) **lo decide el cliente** **[P]**. Hasta entonces, `/api/leads` responde
503 y la interfaz deriva a Instagram (nunca un éxito falso).

## 3. Recorrido del visitante

```
Instagram / YouTube / directo
        │
        ▼
S1 Apertura ──(caliente)──► nav "Aplicar a CLASE" ───────────────┐
        │ (frío)                                                 │
        ▼                                                        │
S2 Enfoque → S3 El guion → S4 Oportunidad + invitación           │
        │                                                        │
        ▼                                                        │
S5 CLASE ──► "Quiero aplicar" ──────────────────────────────────►│
        │                                                        ▼
S6 Archivo (evidencia) ─────────────────────────────────► S7 Solicitud
        │                                                   │       │
        ▼                                                   │   (prefiere
S8 Preguntas ──► "Escribir por Instagram" (secundario)      │    DM) → @clase.hq
        │                                                   ▼
S9 Créditos ──► "Aplicar a CLASE" ─────────────────► /gracias (sello)
```

| Etapa del brief | Sección | Qué tiene que pasar |
| --- | --- | --- |
| 1. Primera impresión | S1 | Entender en 3 segundos quién es Lucas y que existe CLASE |
| 2. Autoridad | S2, S3 | Creer que sabe de lo que habla, sin cifras infladas |
| 3. Conexión | S4 | Reconocer la oportunidad y la propia situación |
| 4. CLASE | S5 | Entender qué es, para quién y qué ofrece |
| 5. Propuesta de valor | S5, S6 | Ver pilares y evidencias verificables |
| 6. Conversión | S7 (+ S8, S9) | Enviar la solicitud o escribir por Instagram |

## 4. Jerarquía de acciones y ubicación de CTA

| Prioridad | Acción | Dónde | Texto |
| --- | --- | --- | --- |
| **1. Principal** | Enviar solicitud | S7 | **Enviar solicitud** |
| 1. Accesos al principal | Ir al formulario | Nav (siempre), barra inferior mobile, S5, S9 | **Aplicar a CLASE** / **Quiero aplicar** |
| 2. Exploración | Ir a CLASE | S1 (primario del hero) | **Conocer CLASE** |
| 3. Exploración | Ir a la historia | S1 (enlace) | **Ver su historia** |
| 4. Alternativa | DM a CLASE | S7 (bajo el formulario), S8 | **Escribir a @clase.hq** |

**Reglas:**

- Un solo botón visualmente primario por pantalla.
- **Cinco** apariciones de CTA hacia el formulario en toda la página (nav,
  barra mobile, S5, S7, S9), no después de cada sección.
- El hero **no** pide aplicar al visitante frío: lo invita a conocer CLASE.
  La nav sí ofrece aplicar a quien ya llega decidido.

### Alternativas de texto para el CTA principal

| Texto | Cuándo | Nota |
| --- | --- | --- |
| **Aplicar a CLASE** (recomendado) | Generación abierta | Respaldado: el acceso es por aplicación **[V]** |
| Quiero aplicar | CTA intermedio (S5) | Primera persona, después de leer la propuesta |
| Solicitar mi lugar | Alternativa | Evitarla si no hay cupo definido: sugiere escasez |
| Quiero saber más | Si se prefiere menos compromiso | Menor intención, más leads fríos |
| Sumarme a la lista | Sin generación abierta | Variante D |
| Explorar la mentoría | **No recomendado** | CLASE no se presenta como "mentoría" **[V]** |

## 5. Formulario

### Campos mínimos

| Campo | Tipo | Obligatorio | Por qué |
| --- | --- | --- | --- |
| Nombre y apellido | texto | Sí | Trato personal |
| Email | email | Sí | Contacto formal y registro |
| WhatsApp | tel (con código de país) | **Sí, recomendado** **[A]** | El seguimiento real de este nicho es por mensaje (hoy `requirePhone: false`; cambiarlo en `site.ts` si se aprueba) |
| Usuario de Instagram | texto | No | Es el canal donde ya se conoce el perfil; ayuda a calificar |
| ¿En qué momento estás? | lista (4 opciones) | Sí | Calificación y segmentación del seguimiento |
| ¿Qué te gustaría construir? | texto corto (≤ 280) | No | Intención; da contexto para la conversación |
| Consentimiento | casilla | Sí | Política de privacidad y contacto (`requireConsent: true`) |
| Honeypot | oculto | — | Ya incluido en la plantilla |

Seis campos visibles, dos de ellos opcionales. Sin preguntas de ingresos ni
de presupuesto en este paso (fricción y datos sensibles).

**Requiere extender `schema.ts` de forma genérica** (ver el plan técnico en
`DESIGN_DIRECTION_LUCAS_FOSCALDI.md`).

### Estados

| Estado | Comportamiento |
| --- | --- |
| Inicial | Labels visibles (sin placeholder como label) e inputs de ≥ 16 px |
| Validación | Al salir del campo y al enviar. Mensajes junto al campo con `aria-describedby` y foco al primer error |
| Enviando | Botón deshabilitado con "Enviando…" (`aria-busy`). Sin doble envío (clave de idempotencia) |
| Éxito | Conversión registrada **una vez**, con `event_id` y **antes** de navegar → `/gracias` |
| Error de red | Mensaje y reintento; los datos no se pierden |
| Sin destino (503) | Mensaje que deriva a `@clase.hq` por Instagram, nunca un éxito falso |

### Privacidad y consentimiento

- Texto de consentimiento con enlace a `/privacidad`. El texto legal y el
  titular del tratamiento son **[P]** (país del responsable pendiente).
- Los datos solo viajan del servidor al destino autorizado. No hay `fetch`
  del navegador a un CRM (regla 7).
- Ningún dato personal en la URL de `/gracias`.
- El tracking (GTM, Pixel, Clarity) sigue **inactivo** hasta tener IDs y una
  decisión sobre consentimiento.

## 6. Experiencia posterior a la conversión

**`/gracias`** (noindex; no dispara conversiones, regla 8):

1. El **sello de CLASE** se imprime una vez: cierre narrativo de "la
   invitación". **[C]**
2. "Solicitud enviada." y qué pasa ahora, con plazo de respuesta **[P]**.
3. Mientras tanto: la historia de Lucas en YouTube (verificada) y el
   Instagram de CLASE.
4. Sin pedidos extra (ni compartir ni comprar): se respeta el paso que dio la
   persona.

**Seguimiento recomendado (fuera de la web, decisión del cliente) [H]:**

- Respuesta en menos de 24-48 h por WhatsApp o DM. En este nicho, la
  velocidad pesa más que el formulario.
- Si el proceso incluye una llamada, **entonces** se comparte el Calendly
  (opción C) solo con perfiles calificados.

## 7. Cómo presentar CLASE para que convierta

1. **Nombrarla temprano** (nav y hero) y **explicarla tarde** (S5): no hay
   misterio artificial, pero sí contexto antes de pedir algo.
2. **Primero qué es, después para quién y después cómo se entra.** El
   proceso por pasos reduce la incertidumbre (la idea más valiosa del Figma).
3. **Ficha técnica honesta:** mostrar solo lo confirmado. Si la inversión no
   se publica, decirlo: "La inversión se informa en la conversación".
4. **Filtro explícito** ("para quién no es"): sube la calidad del lead y
   coincide con su discurso de selección.
5. **Evidencia con fecha**, no testimonios sueltos (S6).

## 8. Medición (cuando se autorice el tracking)

| Evento | Disparador | Estado |
| --- | --- | --- |
| `cta_click` (con ubicación: nav, mobile, s5, s9) | Clic en CTA hacia el formulario | Propuesta; requiere GTM **[P]** |
| `form_start` | Primer foco en un campo | Propuesta |
| `generate_lead` / Pixel `Lead` | Envío confirmado por el servidor, una vez, con `event_id` | Ya implementado en la plantilla (`trackLead`); inactivo sin IDs |
| UTM y click IDs | `AttributionCapture` → se adjuntan al lead | Ya implementado |

KPI propuestos: tasa de solicitud (envíos / visitas), proporción de
solicitudes calificadas (definida por CLASE) y tiempo de respuesta.

## 9. Decisiones pendientes (priorizadas)

**Estado al 2026-11-20:** se aprobaron las preguntas 2 (formulario +
Instagram, WhatsApp obligatorio), 4, 5, 6, 7, 8 (H1 opción A), 9 (aspirantes,
Argentina) y 10 (enlace para dueños de negocio). El detalle está en la sección
0 de `BRIEF_LUCAS_FOSCALDI.md`.

**Siguen abiertas:**

- La oferta de CLASE (1). Se construye una beta con la ficha técnica mínima.
- El destino de las solicitudes y quién responde (parte de 2).
- Las fotos definitivas y el logo oficial (3).
- GitHub, Vercel y dominio (11). `next` ya está actualizado.

Lista original:

### Bloqueantes para COMENZAR DISEÑO

1. **Oferta de CLASE a promocionar:** ¿hay una próxima generación abierta?
   ¿Qué formato, duración y modalidad tiene? ¿Se publica la inversión?
   ¿Qué incluye exactamente "conexión con negocios"?
2. **Captación:** ¿aprobás el formulario propio + Instagram como alternativa?
   ¿A qué **destino** van las solicitudes y quién responde (y en qué plazo)?
   ¿WhatsApp obligatorio?
3. **Material autorizado:** ¿hay sesión de fotos o se usan originales
   existentes? ¿Logo oficial de CLASE (la "C" y el wordmark) en vector y
   manual de marca?
4. **Afirmaciones a validar con Lucas:** escenas del guion (incluida la
   estafa), omisión o inclusión de Adidas, menciones de países de clientes,
   personas que aparecen en el Archivo y respuestas de las preguntas
   frecuentes.

### Necesarias antes del diseño final

5. ¿Aprobás la dirección "Corte de Director" (paleta Sala/Marfil/Champán y
   la regla del dorado)?
6. ¿Aprobás Instrument Serif + Manrope + Courier Prime (utilitaria)?
7. ¿Aprobás los tres momentos (subtítulo del hero, El guion, sello) y los
   descartes?
8. ¿Qué H1 elegís (A, B o C)?
9. ¿Audiencia prioritaria = aspirantes a Director de Marca Personal?
   ¿Mercado/país del aviso legal y del prefijo telefónico por defecto?

### Opcionales

10. ¿Incluimos un enlace secundario para dueños de negocio ("¿Tenés un
    negocio y buscás un director?") o se excluyen de esta landing?
11. Siguen abiertas del PROMPT 1: repositorio GitHub, equipo de Vercel,
    actualización de `next` a 16.4.6, dominio y handle oficial de Instagram.
