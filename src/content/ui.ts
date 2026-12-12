/*
  Textos de las piezas de sistema (formularios, banner de consentimiento, 404,
  error). Un solo sitio para adaptar la voz del cliente.

  Lucas Foscaldi: español rioplatense con voseo (mercado Argentina, aprobado
  2026-11-20).

  El copy de cada landing NO va aquí: va en el content.ts de su carpeta.
*/
export const ui = {
  form: {
    name: "Nombre y apellido",
    email: "Email",
    phone: "WhatsApp",
    optional: "(opcional)",
    consentBefore: "Acepto la",
    consentLink: "política de privacidad",
    submit: "Enviar",
    submitting: "Enviando…",
    success: "Datos recibidos.",
    error: "No se pudo enviar el formulario. Volvé a intentarlo en unos segundos.",
  },
  validation: {
    name: "Escribí tu nombre.",
    email: "Revisá el email: parece incompleto.",
    phone: "Revisá el número: incluí el código de área.",
    phoneRequired: "Necesitamos tu WhatsApp para enviarte el acceso.",
    consent: "Para enviar la solicitud necesitamos tu aceptación.",
  },
  consent: {
    title: "Cookies",
    body: "Usamos cookies de analítica y de marketing solo si las aceptás. Podés cambiar tu decisión cuando quieras.",
    more: "Más información",
    accept: "Aceptar",
    reject: "Rechazar",
    configure: "Configurar",
    save: "Guardar selección",
    analytics: "Analítica: medir visitas y comportamiento en la página.",
    marketing: "Marketing: medir y personalizar campañas publicitarias.",
    reopen: "Cambiar preferencias de cookies",
  },
  system: {
    preparingTitle: "Proyecto en preparación",
    preparingBody: "Este sitio todavía no está publicado.",
    notFoundTitle: "Página no encontrada",
    notFoundBody: "La dirección no existe o ya no está disponible.",
    backHome: "Ir al inicio",
    errorTitle: "Algo salió mal",
    errorBody: "No se pudo mostrar esta sección.",
    retry: "Reintentar",
    legalPending: "PENDIENTE: el texto legal lo provee el cliente.",
  },
} as const;
