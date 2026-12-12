"use client";

import Image from "next/image";
import { useState } from "react";
import { VIDEO } from "../content";

/*
  VSL de la masterclass (PandaVideo) con fachada: hasta que el visitante toca
  "play" solo se descarga la miniatura (sin el reproductor de terceros), lo que
  cuida el LCP en móvil. Al tocar, se monta el reproductor de Panda con sus
  controles (pausa, línea de tiempo, volumen) y arranca con sonido porque hubo
  un gesto del visitante. Nunca hay autoplay con sonido forzado.
*/
export function VideoVsl() {
  const [activo, setActivo] = useState(false);

  return (
    <div className="lf-video">
      {activo ? (
        <iframe
          src={`${VIDEO.embed}&autoplay=true`}
          title={VIDEO.titulo}
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" className="lf-video__fachada" onClick={() => setActivo(true)}>
          <Image
            src={VIDEO.miniatura}
            alt=""
            fill
            sizes="(min-width: 1100px) 992px, 100vw"
            quality={85}
            fetchPriority="high"
            loading="eager"
          />
          <span className="lf-play" aria-hidden="true">
            <svg viewBox="0 0 24 28" fill="currentColor">
              <path d="M0 0v28l24-14z" />
            </svg>
          </span>
          <span className="lf-video__rotulo lf-label !text-[var(--lf-paper)]">{VIDEO.etiqueta}</span>
          <span className="sr-only">{VIDEO.play}</span>
        </button>
      )}
    </div>
  );
}
