import { Cormorant_Garamond, Manrope } from "next/font/google";

/*
  Fuentes de la landing (ver CONTEXTO.md, "Sistema visual").
  Se declaran aquí y se aplican en el layout de la landing, nunca en el raíz.

  - Cormorant Garamond: titulares. Es la serif de la marca en la landing
    publicada (foscaldi.com/clase). Dos pesos, con itálica para el énfasis.
  - Manrope (variable): texto, formulario y etiquetas. Ya estaba en el
    proyecto; reemplaza a Lato/Inter de la página publicada con más carácter.
*/

export const display = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-lf-display",
  display: "swap",
});

export const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-lf-sans",
  display: "swap",
});
