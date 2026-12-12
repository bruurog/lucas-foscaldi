import localFont from "next/font/local";
import { Cormorant_Garamond, Manrope } from "next/font/google";

/*
  Fuentes de la landing (ver CONTEXTO.md, "Sistema visual").
  Se declaran aquí y se aplican en el layout de la landing, nunca en el raíz.

  - Cormorant Garamond: titulares en mayúsculas (serif de la marca). Solo
    redonda: la itálica se reemplazó por Biro Script.
  - Biro Script Plus: el énfasis manuscrito (antes, itálica). Archivo del
    cliente, recortado a latín básico + Latin-1 (`_fonts/`).
  - Helvetica Now Display Regular: todos los números. Dos usos:
      · `numeros`: piezas numéricas (10.000, contador, índices);
      · `digitos`: solo los dígitos 0-9 (unicode-range) delante de la serif,
        para que las cifras dentro de un titular también salgan en Helvetica
        y no en los números antiguos de Cormorant.
  - Manrope (variable): cuerpo, UI y formulario.

  Licencias: Helvetica Now y Biro Script son tipografías comerciales; ver
  PENDIENTES-CLIENTE.md (licencia web).
*/

export const display = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal"],
  subsets: ["latin"],
  variable: "--font-lf-display",
  display: "swap",
});

export const script = localFont({
  src: "./_fonts/biro-script-plus.woff",
  weight: "400",
  style: "normal",
  variable: "--font-lf-script",
  display: "swap",
  preload: false,
});

export const numeros = localFont({
  src: "./_fonts/helvetica-now-display-regular.woff",
  weight: "400",
  style: "normal",
  variable: "--font-lf-num",
  display: "swap",
});

/* Sin fuente de respaldo generada: el respaldo no llevaría unicode-range y
   se quedaría con todas las letras de la serif. */
export const digitos = localFont({
  src: "./_fonts/helvetica-now-display-regular.woff",
  weight: "400",
  style: "normal",
  variable: "--font-lf-digitos",
  display: "swap",
  adjustFontFallback: false,
  fallback: [],
  preload: false,
  declarations: [
    { prop: "unicode-range", value: "U+0030-0039" },
    /* Igualar la altura de las cifras (Helvetica, cap 0,71 em) a la de las
       mayúsculas de Cormorant (~0,63 em) para que no salten en el texto. */
    { prop: "size-adjust", value: "88%" },
  ],
});

export const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-lf-sans",
  display: "swap",
});
