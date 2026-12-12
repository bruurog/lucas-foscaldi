"use client";

/*
  Pie de los carruseles móviles: contador "01 / 05", barra de progreso fina
  (se mueve con --lf-progreso, que escribe useCarrusel) y flechas para
  navegar sin deslizar. Las flechas son botones de 44 px: cómodos al tacto.
*/
export function CarruselControles({
  total,
  etiqueta,
  onAnterior,
  onSiguiente,
}: {
  total: number;
  etiqueta: string;
  onAnterior: () => void;
  onSiguiente: () => void;
}) {
  const dos = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="lf-carrusel__pie">
      <span className="lf-carrusel__contador" data-carrusel-contador aria-hidden="true">
        {`01 / ${dos(total)}`}
      </span>
      <span className="lf-carrusel__barra" aria-hidden="true">
        <i />
      </span>
      <span className="lf-carrusel__flechas">
        <button type="button" className="lf-carrusel__flecha" onClick={onAnterior} aria-label={`${etiqueta}: anterior`}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 3.5 5.5 8l4.5 4.5" />
          </svg>
        </button>
        <button type="button" className="lf-carrusel__flecha" onClick={onSiguiente} aria-label={`${etiqueta}: siguiente`}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </button>
      </span>
    </div>
  );
}
