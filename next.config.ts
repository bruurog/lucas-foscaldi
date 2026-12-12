import type { NextConfig } from "next";
import { isSiteIndexable } from "./src/lib/indexing";

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    /* Lista blanca obligatoria desde Next 16: una calidad que no esté aquí se
       ignora en silencio y se sirve la por defecto. Añadir valores con motivo. */
    qualities: [75, 85],
    /* Miniatura del VSL de la masterclass (PandaVideo). Solo esta cuenta. */
    remotePatterns: [new URL("https://b-vz-52c47ea8-223.tv.pandavideo.com.br/**")],
  },

  async headers() {
    if (isSiteIndexable()) return [];

    /* Mientras el sitio no se publique conscientemente, toda respuesta lleva
       noindex. Es la barrera que funciona aunque una página olvide su
       metadata, y cubre también PDFs y otros archivos de public/. */
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
