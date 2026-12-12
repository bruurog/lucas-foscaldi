import { ANCLAS, PROGRAMA } from "../content";
import { Cta } from "../_components/Cta";
import { ProgramaLista } from "../_components/ProgramaLista";
import modelo from "../_assets/capitulo-modelo.webp";
import primerCliente from "../_assets/capitulo-primer-cliente.webp";
import ingresos from "../_assets/capitulo-ingresos.webp";
import habilidades from "../_assets/capitulo-habilidades.webp";
import regalos from "../_assets/capitulo-regalos.webp";

/* 3 · Qué se aprende: cinco capítulos numerados con índice fotográfico. */
export function Programa() {
  return (
    <section id={ANCLAS.programa} className="lf-section" aria-labelledby="programa-titulo">
      <div className="lf-wrap">
        <div className="lf-programa__head">
          <p className="lf-label">{PROGRAMA.etiqueta}</p>
          <h2 id="programa-titulo" className="lf-h2">
            {PROGRAMA.titulo.antes} <span className="lf-it">{PROGRAMA.titulo.enfasis}</span>
          </h2>
        </div>

        <ProgramaLista fotos={{ modelo, primerCliente, ingresos, habilidades, regalos }} />

        <div className="mt-14 flex justify-center lg:justify-end">
          <Cta />
        </div>
      </div>
    </section>
  );
}
