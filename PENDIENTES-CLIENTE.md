# Pendientes del cliente — Landing masterclass de Lucas Foscaldi

Material y definiciones que hay que pedirle a Lucas o a su equipo. La landing
funciona hoy con el material verificado de https://foscaldi.com/clase/. Lo que
falta afecta la calidad visual o la publicación, según se indica en cada
punto. No hay contenido inventado ni marcadores falsos en la página.

Prioridad: **🔴 bloquea la publicación** · 🟠 importante para la calidad · 🟢 mejora.

---

## 1. 🔴 Destino de los registros (webhook de GHL) en el servidor

- **Qué se necesita:** confirmar que el workflow de GHL que hoy recibe los
  registros de foscaldi.com/clase sigue siendo el destino. Además, autorizar
  que el servidor de la landing lo use como `LEADS_WEBHOOK_URL`.
  URL actual (está en el código público de la página): `https://services.leadconnectorhq.com/hooks/2FPUC2xtiFau5RkLMhqq/webhook-trigger/b050bea4-…`.
- **Sección:** Registro (formulario de 2 pasos).
- **Por qué:** sin destino, `/api/leads` responde 503 y el formulario muestra
  el error. Nunca muestra un éxito falso. No se cargó la URL en `.env.local`
  para no mandar registros de prueba a producción.
- **Formato:** variable de entorno `LEADS_WEBHOOK_URL` en Vercel (Production).
  Opcional: `LEADS_WEBHOOK_SECRET` si el workflow valida una cabecera.
- **Bloquea:** sí.
- **Nota técnica:** el payload mantiene las claves que el workflow ya mapea:
  `name`, `email`, `phone` (internacional, `+549…`), `revenue_range`,
  `revenue_floor`, `calificado`, `page`, `utm_*`, `fbclid`, `fbp`, `fbc`,
  `referrer` y `event_id`. Suma `first_name`, `last_name`, `source`,
  `submitted_at` y `answer_*`. Conviene hacer una prueba con un registro de
  prueba **autorizado** y revisar el contacto en GHL.

## 2. 🔴 Tracking: Meta Pixel, Atribu y consentimiento

- **Qué se necesita:**
  1. Confirmar el Pixel `1432353972332434` (el de la página publicada) y el
     tracker de Atribu (`trk_live_6e20…`).
  2. Decidir el consentimiento. La página publicada carga el Pixel sin
     banner. La landing nueva exige consentimiento por defecto
     (`NEXT_PUBLIC_CONSENT_MODE` vacío = `required`): el Pixel y Atribu
     solo se cargan si el visitante acepta. Para el mismo comportamiento que
     hoy, `NEXT_PUBLIC_CONSENT_MODE=not-required`, con validación legal
     del mercado.
  3. Si usan la Conversions API desde GHL: confirmar que deduplica con el
     `event_id` del payload.
- **Sección:** toda la página (PageView) y el formulario (Lead, LeadCalificado).
- **Por qué:** sin estas variables no se mide ninguna conversión. Con
  consentimiento obligatorio, parte del tráfico de anuncios no se mide.
- **Formato:** `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_ATRIBU_KEY` y
  `NEXT_PUBLIC_CONSENT_MODE` en Vercel.
- **Bloquea:** sí, para lanzar campañas.

## 3. 🟠 Fotografías en alta resolución

Las fotos reales que existen hoy salen de la página publicada y están muy
comprimidas. Se usan tal cual, en blanco y negro, pero en pantallas retina
se ven blandas.

| Archivo en `_assets/` | Sección | Tamaño actual | Pedido |
| --- | --- | --- | --- |
| `escena-estudio.webp` | Hero (fondo) | 1920×1080, 23 KB | Original de la misma escena (Lucas en el escritorio y caminando en el estudio), ≥ 2560 px de ancho, JPG de máxima calidad |
| `capitulo-*.webp` (5) | Programa | 760 px de ancho | Originales ≥ 1600 px, verticales u horizontales |
| `lucas-retrato.webp` | Lucas | 756×740 | Retrato vertical 4:5, ≥ 2000 px de alto, idealmente con fondo oscuro o neutro |
| `viaje-01…13.webp` | Tira de fotos | 540 px de ancho | Originales ≥ 1200 px |

- **Por qué:** la dirección de arte depende de la fotografía. Con originales
  se gana nitidez sin tocar el diseño: se reemplazan los archivos con el mismo
  nombre.
- **Bloquea:** no.

## 4. 🟠 Testimonios: versiones optimizadas para web y portadas

- **Qué se necesita:** los 5 videos (Luca Levaggi, Federico Serpa, Luca
  Perini, Facundo Conca y Fidel Bereciartua) en MP4 H.264 + AAC, a 1080 p como
  máximo, idealmente < 25 MB cada uno. También una portada (fotograma
  representativo) por video, en 1600×900.
- **Sección:** Alumnos.
- **Por qué:** hoy son archivos `.mov` alojados en GHL. Chrome los reproduce,
  pero en algunos navegadores y equipos un `.mov` puede no reproducirse o
  tardar en cargar. Sin portada, el primer fotograma sale del propio archivo.
  En celular, la galería pide los metadatos del video activo y del siguiente
  para mostrar ese fotograma: con portadas, eso deja de hacer falta.
- **Bloquea:** no (funcionan como en la página publicada).

## 5. 🟠 Aprobación de los testimonios y del aviso de resultados

- **Qué se necesita:** confirmar que los 5 alumnos aprobaron el uso de su
  nombre, imagen y cifras. Decidir también si hace falta un aviso de
  resultados no típicos. Se quitó de la página (2026-12-12) porque no está en
  la referencia; si el asesor legal o la cuenta publicitaria lo exige, se
  vuelve a poner en una línea, en la sección de alumnos.
- **Sección:** Alumnos.
- **Por qué:** las cifras de ingresos en anuncios pagos requieren contexto
  (políticas de Meta sobre promesas de ingresos).
- **Bloquea:** no técnicamente. Recomendado antes de pautar.

## 6. 🟠 Textos legales

- **Qué se necesita:** política de privacidad y de cookies con el titular
  responsable, país y contacto. Validar también que alcanza el aviso "Al
  registrarte aceptás que te contactemos por email y WhatsApp", sin casilla,
  como en la página publicada.
- **Sección:** pie, formulario y banner de cookies.
- **Por qué:** `/privacidad` y `/cookies` hoy muestran "PENDIENTE".
- **Bloquea:** sí, si el banner de consentimiento queda activo o si se
  publica en un mercado que lo exige.

## 6 bis. 🔴 Licencia web de las tipografías

- **Qué se necesita:** confirmar que hay licencia **web** (webfont) para
  Helvetica Now Display (Monotype) y Biro Script Plus (Typesenses). Las dos son
  comerciales: una licencia de escritorio no cubre servirlas en un sitio.
- **Sección:** toda la página (números y énfasis manuscrito).
- **Por qué:** la landing las sirve como archivos `.woff` desde el propio
  sitio.
- **Bloquea:** sí, para publicar. Sin licencia, se vuelve a Cormorant (libre)
  cambiando `fonts.ts`.

## 7. 🟢 Datos de la clase que no están publicados

- **Plataforma de la clase en vivo** (Zoom, YouTube, otra). Hoy solo dice "el
  acceso te llega por email", y no se inventó.
- **Duración aproximada de la clase.**
- **Duración del VSL**, si quieren mostrarla en el botón de play.
- **Bloquea:** no.

## 8. 🟢 Dominio y despliegue

- **Qué se necesita:** definir dónde se publica (¿reemplaza a
  foscaldi.com/clase en GHL o va en otro dominio o subdominio?), el
  repositorio de GitHub y el equipo de Vercel (ver `docs/HANDOFF.md`).
- **Por qué:** sin dominio no hay canonical ni medición real de Core Web
  Vitals.
- **Bloquea:** sí, para publicar.

## 9. 🟢 Después del 15 de diciembre

- **Qué se necesita:** la próxima fecha, o la decisión de qué mostrar cuando la
  clase termine. Hoy la cuenta regresiva desaparece al empezar la clase, pero
  los textos siguen diciendo "martes 15 de diciembre".
- **Bloquea:** no hasta el 15/12 a las 19 h ARG.
