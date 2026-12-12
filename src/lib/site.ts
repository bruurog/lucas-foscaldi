/*
  Configuración pública del sitio: segura para importar en servidor y en
  cliente. Nada sensible va aquí; los secretos se leen solo en los route
  handlers.

  Al iniciar un cliente, este es el primer archivo a completar.

  Cliente: Lucas Foscaldi (2026-11-20). Confirmado: nombre, idioma español y
  mercado Argentina (locale es_AR, teléfonos sin prefijo interpretados como AR).
  Ver docs/HANDOFF.md.
*/
export const site = {
  /** Nombre de marca: título por defecto, plantilla de títulos y og:site_name. */
  name: "Lucas Foscaldi",
  /** Descripción por defecto (las páginas definen la suya). */
  description:
    "Masterclass gratuita y en vivo de Lucas Foscaldi: cómo trabajar con pocos clientes como Director de Marca Personal.",
  /** Atributo lang de <html>. */
  lang: "es",
  /** og:locale. */
  locale: "es_AR",
  /** País por defecto para interpretar teléfonos sin prefijo (ISO 3166-1 alfa-2). */
  defaultCountry: "AR",
  legal: {
    privacyPath: "/privacidad",
    cookiesPath: "/cookies",
  },
  leads: {
    /** Si el teléfono es obligatorio en todos los formularios del sitio. */
    requirePhone: true, // WhatsApp obligatorio: por ahí llega el acceso a la masterclass
    /**
     * Exigir la casilla de aceptación de la política de privacidad.
     * Masterclass (2026-12-11): sin casilla, igual que el registro publicado en
     * foscaldi.com/clase. El aviso "Al registrarte aceptás que te contactemos
     * por email y WhatsApp" va junto al botón y el formulario envía consent: true.
     * Validación legal pendiente: ver PENDIENTES-CLIENTE.md.
     */
    requireConsent: false,
    /**
     * Respuestas que, además de answer_<clave>, viajan al webhook con su clave
     * original. El workflow de GHL de la masterclass ya mapea estas claves
     * (revenue_range, calificado…): cambiarles el nombre rompería el mapeo.
     */
    passthroughAnswers: ["revenue_range", "revenue_floor", "calificado", "page", "fbp", "fbc"] as readonly string[],
  },
} as const;
