import { ALUMNOS, ANCLAS } from "../content";
import { AlumnosVitrina } from "../_components/AlumnosVitrina";
import { Cta } from "../_components/Cta";

/* 6 · Testimonios en video de alumnos de Lucas (contenido de la landing publicada). */
export function Alumnos() {
  return (
    <section id={ANCLAS.alumnos} className="lf-section" aria-labelledby="alumnos-titulo">
      <div className="lf-wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <div>
            <p className="lf-label">{ALUMNOS.etiqueta}</p>
            <h2 id="alumnos-titulo" className="lf-h2 mt-4">
              {ALUMNOS.titulo.antes} <span className="lf-it">{ALUMNOS.titulo.enfasis}</span>
            </h2>
          </div>
        </div>

        <AlumnosVitrina />

        <div className="mt-16 flex justify-center">
          <Cta />
        </div>
      </div>
    </section>
  );
}
