"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { EVENTO, REGISTRO } from "../content";

/*
  Cuenta regresiva hasta EVENTO.fechaISO (fecha y zona verificadas). No se
  reinicia ni inventa urgencia: cuando la clase empieza, desaparece.

  El servidor pinta "--" (no conoce la hora del visitante) y el cliente toma
  el control al hidratar, sin desajuste de hidratación.
*/

const OBJETIVO = Date.parse(EVENTO.fechaISO);

function suscribir(avisar: () => void) {
  const id = window.setInterval(avisar, 1000);
  return () => window.clearInterval(id);
}

const segundoActual = () => Math.floor(Date.now() / 1000);
const enServidor = () => null;

const dos = (n: number) => String(n).padStart(2, "0");

export function Contador({ className }: { className?: string }) {
  const ahora = useSyncExternalStore(suscribir, segundoActual, enServidor);

  const restante = ahora === null ? null : Math.max(0, OBJETIVO / 1000 - ahora);
  if (restante === 0) return null;

  const valores =
    restante === null
      ? null
      : {
          d: Math.floor(restante / 86400),
          h: Math.floor(restante / 3600) % 24,
          m: Math.floor(restante / 60) % 60,
          s: Math.floor(restante) % 60,
        };

  const u = REGISTRO.contadorUnidades;
  const celdas = [
    { clave: "d", etiqueta: u.d },
    { clave: "h", etiqueta: u.h },
    { clave: "m", etiqueta: u.m },
    { clave: "s", etiqueta: u.s },
  ] as const;

  return (
    <div className={className}>
      <p className="lf-label">{REGISTRO.contadorTitulo}</p>
      <div
        className={cn("lf-contador mt-3")}
        role="timer"
        aria-label={
          valores
            ? `${valores.d} días, ${valores.h} horas y ${valores.m} minutos para el comienzo de la clase`
            : REGISTRO.contadorTitulo
        }
      >
        {celdas.map((celda) => (
          <div key={celda.clave} aria-hidden="true">
            <span className="lf-contador__n">{valores ? dos(valores[celda.clave]) : "--"}</span>
            <span className="lf-label mt-2 block">{celda.etiqueta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
