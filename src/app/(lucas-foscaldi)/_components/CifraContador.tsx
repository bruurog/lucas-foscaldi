"use client";

import { useEffect, useRef } from "react";

/*
  "10.000" del hero: sube de 0 a la cifra final una sola vez, con
  desaceleración suave (ease-out exponencial, 1,8 s).

  - Sin saltos de diseño: un "fantasma" invisible con la cifra final reserva
    el ancho exacto, y el número que se anima se apoya a la izquierda, pegado a
    "USD", y crece hacia la derecha.
  - Sin re-renders de React: el texto se escribe directo en el nodo en cada
    frame de requestAnimationFrame.
  - El HTML del servidor ya trae "10.000", oculto un instante: si la página
    hidrata rápido, se muestra desde 0 y sube; si tarda (o no hay JavaScript),
    el CSS lo muestra igual a los 1,6 s con el valor final, sin animar.
  - Con prefers-reduced-motion se queda en el valor final.
  - Formato español con punto de miles (siempre, también entre 1.000 y 9.999).
*/

const DURACION_MS = 1800;
/** Si la página hidrata después de esto, la cifra ya se vio: no se reinicia. */
const LIMITE_HIDRATACION_MS = 1500;
/** La animación arranca junto con la entrada del titular (ver .lf-in). */
const RETRASO_MS = 250;

const conPuntos = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const desacelera = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function CifraContador({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = conPuntos(valor);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (performance.now() > LIMITE_HIDRATACION_MS) return;

    let raf = 0;
    let inicio = 0;
    nodo.textContent = "0";
    /* Hasta acá el número estaba oculto (ver .lf-cifra en el CSS): así nunca
       se ve "10.000" → "0" de golpe al hidratar. */
    if (nodo.parentElement) nodo.parentElement.dataset.listo = "true";

    const paso = (ahora: number) => {
      if (!inicio) inicio = ahora;
      const t = Math.min(1, (ahora - inicio) / DURACION_MS);
      nodo.textContent = conPuntos(Math.round(desacelera(t) * valor));
      if (t < 1) raf = requestAnimationFrame(paso);
    };
    const espera = window.setTimeout(() => {
      raf = requestAnimationFrame(paso);
    }, RETRASO_MS);

    return () => {
      window.clearTimeout(espera);
      cancelAnimationFrame(raf);
      nodo.textContent = final;
    };
  }, [valor, final]);

  return (
    <span className="lf-cifra">
      <span className="sr-only">{final}</span>
      <span className="lf-cifra__fantasma" aria-hidden="true">
        {final}
      </span>
      <span ref={ref} className="lf-cifra__vivo" aria-hidden="true">
        {final}
      </span>
    </span>
  );
}
