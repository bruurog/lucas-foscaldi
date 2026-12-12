"use client";

import { useEffect, useState } from "react";
import { BARRA } from "../content";
import { Cta } from "./Cta";

/*
  CTA flotante: píldora abajo en celular/tablet, barra fina arriba en
  escritorio. Aparece cuando el CTA del hero salió de la pantalla y se esconde
  mientras haya otro botón o un video a la vista:

  - [data-barra]: se esconde mientras el elemento está en pantalla (CTA del
    hero, video, formulario, galería de testimonios). Así nunca tapa controles
    de video ni el formulario mientras se completa.
  - [data-barra="movil"]: igual, pero solo en celular/tablet (< 1024 px). Son
    los botones de cada sección: abajo, la píldora y el botón quedarían
    apilados diciendo lo mismo. En escritorio la barra va arriba y no molesta.
  - [data-barra="fin"]: marcador al final del contenido. Desde que entra en
    pantalla (y también después, cuando ya quedó arriba) se está viendo el
    cierre, que tiene su propio botón.
*/
export function BarraFija() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    /* Scroll + rAF en vez de IntersectionObserver: un salto de scroll (ancla,
       tecla Fin) puede pasar por encima del marcador sin que el observer lo
       note, y la barra quedaría tapando el pie. */
    let pendiente = 0;
    const calcular = () => {
      pendiente = 0;
      const alto = window.innerHeight;
      const movil = window.matchMedia("(max-width: 63.99rem)").matches;
      let ocultar = false;
      for (const el of document.querySelectorAll<HTMLElement>("[data-barra]")) {
        if (el.dataset.barra === "movil" && !movil) continue;
        const r = el.getBoundingClientRect();
        const enPantalla = r.bottom > 0 && r.top < alto;
        ocultar ||= el.dataset.barra === "fin" ? r.top < alto : enPantalla;
      }
      setVisible(!ocultar);
    };
    const programar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(calcular);
    };
    programar();
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    return () => {
      window.removeEventListener("scroll", programar);
      window.removeEventListener("resize", programar);
      cancelAnimationFrame(pendiente);
    };
  }, []);

  return (
    <div className="lf-barra" data-visible={visible} inert={!visible}>
      <div className="mx-auto flex w-full max-w-[var(--lf-max)] items-center justify-between gap-6">
        <p className="lf-barra__texto lf-label">
          <span className="lf-live">{BARRA.texto}</span>
        </p>
        <Cta className="lf-cta--block lg:!w-auto" />
      </div>
    </div>
  );
}
