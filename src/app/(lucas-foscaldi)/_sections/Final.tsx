import Image from "next/image";
import { CIERRE, PIE } from "../content";
import { Cta } from "../_components/Cta";
import { AjusteFinal } from "../_components/AjusteFinal";
import { Grano } from "../_components/Grano";
import dubai from "../_assets/viaje-12.webp";

/*
  7 · Cierre + pie, fusionados en un solo bloque.

  El bloque está "debajo" de la landing: queda fijo al fondo de la pantalla
  (position: sticky; bottom: 0) y detrás del contenido. Al terminar "Casos
  reales", el contenido sube como una cortina y lo deja ver. La foto se acerca y
  el texto sube mientras se descubre (animación ligada al scroll, opcional).

  Si la pantalla es demasiado baja para mostrar el bloque entero, el efecto se
  desactiva y el bloque sigue en el flujo normal (AjusteFinal + .lf-final).
*/
export function Final() {
  return (
    <div className="lf-final">
      <div className="lf-final__foto" aria-hidden="true">
        {/* Queda "visible" desde el inicio (está fija detrás del contenido), así que el
            navegador la pide enseguida: prioridad baja para no competir con el hero. */}
        <Image src={dubai} alt="" fill sizes="100vw" quality={85} fetchPriority="low" className="lf-bn" />
      </div>
      <Grano />

      <section className="lf-final__cierre" aria-labelledby="cierre-titulo">
        <div className="lf-wrap lf-final__contenido">
          <h2 id="cierre-titulo" className="lf-cierre__frase">
            {CIERRE.frase.antes} <span className="lf-it">{CIERRE.frase.enfasis}</span>
          </h2>
          <div className="mt-8">
            <Cta />
          </div>
        </div>
      </section>

      <footer className="lf-pie">
        <div className="lf-wrap lf-pie__fila">
          <p className="lf-wordmark lf-pie__marca">{PIE.nombre}</p>
          <p className="lf-pie__copy">{PIE.copyright}</p>
        </div>
      </footer>
      <AjusteFinal />
    </div>
  );
}
