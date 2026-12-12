"use client";

import { useEffect, useRef } from "react";

/*
  Grano de película, como capa de FONDO de una superficie (hero, contenido
  oscuro, página de Lucas, bloque final). Nunca va encima del contenido: queda
  en z-index -1 dentro de la superficie, así el texto, el formulario, los
  botones, las fotos y los videos se ven limpios.

  Cómo está hecho (ver .lf-grano en landing.css):
  - La capa visible es `position: fixed` del tamaño de la pantalla (no del
    alto de la sección), recortada a su sección con `clip-path: inset(0)`.
    Así la textura es chica y barata aunque la sección mida miles de px.
  - Dos texturas PNG de 160 px (6 KB cada una) que se desplazan en línea recta
    y a velocidad constante, en direcciones distintas. Cada ciclo recorre un
    múltiplo exacto del tamaño de la textura, así el final coincide con el
    principio: no hay saltos ni pausas.
  - Solo `transform` (lo resuelve la GPU, sin repintar).
  - Este componente solo apaga la capa cuando la sección no está en pantalla
    (data-visible), sin estado de React: cero re-renders.
*/
export function Grano({ variante = "claro" }: { variante?: "claro" | "oscuro" }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entrada]) => {
      el.dataset.visible = String(entrada.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className="lf-grano" data-variante={variante} aria-hidden="true">
      <span className="lf-grano__capa" />
    </span>
  );
}
