"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

/*
  Texto que se pliega: el arranque siempre a la vista y el resto detrás de
  "Leer más". Mismo comportamiento que el "Leer más" de "Quién es Pilar
  Sousa" (Pilar Sousa, neurometafisica-v1/ui/Pliegue.tsx):

  - La altura se anima con CSS (filas de la rejilla de 0fr a 1fr), sin medir.
  - El texto se funde y sube un poco al entrar (y al revés al salir).
  - Cerrado, el resto queda `inert`: ni el foco ni el lector de pantalla entran
    en lo que no se ve. Sigue en el HTML.
  - Botón sutil: texto con un filete que se completa al pasar por encima y la
    flecha en un círculo fino que gira al abrir.
*/
export function LeerMas({
  inicio,
  resto,
  className,
}: {
  inicio: React.ReactNode;
  resto: React.ReactNode;
  className?: string;
}) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();

  return (
    <div className={className}>
      {inicio}

      <div id={id} inert={!abierto} className="lf-pliegue" data-abierto={abierto}>
        <div className="lf-pliegue__recorte">
          <div className="lf-pliegue__contenido">{resto}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-controls={id}
        className={cn("lf-leer-mas", abierto && "lf-leer-mas--abierto")}
      >
        <span className="lf-leer-mas__texto">{abierto ? "Leer menos" : "Leer más"}</span>
        <span className="lf-leer-mas__icono" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </span>
      </button>
    </div>
  );
}
