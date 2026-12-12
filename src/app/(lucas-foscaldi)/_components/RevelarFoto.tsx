"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/*
  Revela una foto UNA vez, cuando entra en pantalla (recorte que se abre +
  leve acercamiento; ver .lf-revelar en el CSS, solo en celular).

  No está ligado al scroll: la foto no se mueve mientras se desplaza la página.
  Sin JavaScript, o con reduced-motion, la foto se ve directamente.
*/
export function RevelarFoto({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* Si ya está a la vista al cargar, no se anima. */
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.85) return;
    el.dataset.estado = "esperando";
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.dataset.estado = "visto";
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("lf-revelar", className)}>
      {children}
    </div>
  );
}
