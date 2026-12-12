import { ANCLAS, REGISTRO } from "../content";
import { Contador } from "../_components/Contador";
import { Horarios } from "../_components/Horarios";
import { RegistroForm } from "../_components/RegistroForm";
import { VideoVsl } from "../_components/VideoVsl";

/*
  2 · Video y registro. El VSL sube sobre el final del hero (continuación
  natural) y, justo debajo, el formulario: nadie tiene que recorrer la página
  para registrarse. En móvil el formulario va primero; los datos del evento y
  la cuenta regresiva, después.
*/
export function Registro() {
  return (
    <section aria-label="Video de presentación y registro">
      <div className="lf-wrap lf-video-zona" data-barra>
        <VideoVsl />
      </div>

      <div className="lf-wrap lf-registro">
        <div className="lf-registro__grid">
          <div className="order-2 lg:order-1">
            <p className="lf-label">{REGISTRO.etiqueta}</p>
            <h2 className="lf-h2 mt-4">
              {REGISTRO.lateralTitulo.antes} <span className="lf-it">{REGISTRO.lateralTitulo.enfasis}</span>
            </h2>

            <dl className="lf-ficha mt-10">
              {REGISTRO.ficha.map((fila) => (
                <div key={fila.etiqueta}>
                  <dt className="lf-label">{fila.etiqueta}</dt>
                  <dd>{fila.valor}</dd>
                </div>
              ))}
            </dl>

            <Contador className="mt-10" />

            <div className="mt-8">
              <p className="lf-label">{REGISTRO.horariosTitulo}</p>
              <Horarios className="mt-3 !justify-start" />
            </div>
          </div>

          <div id={ANCLAS.registro} className="order-1 lg:order-2 scroll-mt-6 lg:scroll-mt-24" data-barra>
            <RegistroForm />
          </div>
        </div>
      </div>
    </section>
  );
}
