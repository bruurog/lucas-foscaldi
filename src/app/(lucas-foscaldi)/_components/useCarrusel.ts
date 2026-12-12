"use client";

import { useCallback, useEffect, type RefObject } from "react";

/*
  Lógica compartida de los carruseles móviles (programa y alumnos).

  - El desplazamiento es el NATIVO (scroll-snap): el dedo manda, sin librerías
    ni scroll virtual. El scroll vertical de la página no se toca.
  - Lo que cambia con el scroll (capítulo activo, contador, barra de progreso)
    se escribe directo en el DOM dentro de un requestAnimationFrame: cero
    re-renders de React mientras se desliza.
      · data-activo="true" en la tarjeta activa y en su ítem de índice;
      · [data-carrusel-contador] recibe "01 / 05";
      · --lf-progreso (0 a 1) en el contenedor, para la barra.
  - `onActivo` avisa cuando cambia la tarjeta activa (p. ej. para pausar
    videos que salieron de la vista).
*/
export function useCarrusel(
  contenedorRef: RefObject<HTMLElement | null>,
  { onActivo }: { onActivo?: (indice: number) => void } = {},
) {
  useEffect(() => {
    const contenedor = contenedorRef.current;
    const pista = contenedor?.querySelector<HTMLElement>("[data-carrusel-pista]");
    if (!contenedor || !pista) return;
    const tarjetas = Array.from(pista.querySelectorAll<HTMLElement>("[data-carrusel-item]"));
    const indice = Array.from(contenedor.querySelectorAll<HTMLElement>("[data-carrusel-ir]"));
    const contador = contenedor.querySelector<HTMLElement>("[data-carrusel-contador]");
    const total = tarjetas.length;
    const dos = (n: number) => String(n).padStart(2, "0");

    let activo = -1;
    let pendiente = 0;

    const actualizar = () => {
      pendiente = 0;
      const max = pista.scrollWidth - pista.clientWidth;
      const progreso = max > 0 ? pista.scrollLeft / max : 0;
      contenedor.style.setProperty("--lf-progreso", progreso.toFixed(3));

      /* Activa = la tarjeta cuyo borde izquierdo está más cerca del borde de
         alineación (scroll-padding). Al final del recorrido, la última. */
      const inicio = pista.getBoundingClientRect().left + parseFloat(getComputedStyle(pista).scrollPaddingLeft || "0");
      let mejor = 0;
      let distancia = Infinity;
      tarjetas.forEach((t, i) => {
        const d = Math.abs(t.getBoundingClientRect().left - inicio);
        if (d < distancia) {
          distancia = d;
          mejor = i;
        }
      });
      if (progreso > 0.985) mejor = total - 1;

      if (mejor !== activo) {
        activo = mejor;
        tarjetas.forEach((t, i) => (t.dataset.activo = String(i === activo)));
        indice.forEach((b) => {
          const es = Number(b.dataset.carruselIr) === activo;
          b.dataset.activo = String(es);
          if (es) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
        if (contador) contador.textContent = `${dos(activo + 1)} / ${dos(total)}`;
        onActivo?.(activo);
      }
    };

    const programar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(actualizar);
    };

    programar();
    pista.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    return () => {
      pista.removeEventListener("scroll", programar);
      window.removeEventListener("resize", programar);
      cancelAnimationFrame(pendiente);
    };
  }, [contenedorRef, onActivo]);

  /** Lleva la tarjeta `i` al borde de alineación (respeta reduced-motion). */
  const irA = useCallback(
    (i: number) => {
      const pista = contenedorRef.current?.querySelector<HTMLElement>("[data-carrusel-pista]");
      const tarjetas = pista?.querySelectorAll<HTMLElement>("[data-carrusel-item]");
      if (!pista || !tarjetas?.length) return;
      const destino = tarjetas[Math.max(0, Math.min(i, tarjetas.length - 1))];
      const padding = parseFloat(getComputedStyle(pista).scrollPaddingLeft || "0");
      const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      pista.scrollTo({ left: destino.offsetLeft - padding, behavior: suave ? "smooth" : "auto" });
    },
    [contenedorRef],
  );

  /** Tarjeta activa actual, leída del DOM (sin estado de React). */
  const activoActual = useCallback(() => {
    const tarjetas = contenedorRef.current?.querySelectorAll<HTMLElement>("[data-carrusel-item]");
    if (!tarjetas) return 0;
    const i = Array.from(tarjetas).findIndex((t) => t.dataset.activo === "true");
    return i < 0 ? 0 : i;
  }, [contenedorRef]);

  return { irA, activoActual };
}
