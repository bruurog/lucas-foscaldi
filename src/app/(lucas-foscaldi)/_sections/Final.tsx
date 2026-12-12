import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { CIERRE, CTA, PIE } from "../content";
import { Cta } from "../_components/Cta";
import { Horarios } from "../_components/Horarios";
import { AjusteFinal } from "../_components/AjusteFinal";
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
        <Image src={dubai} alt="" fill sizes="100vw" quality={85} className="lf-bn" />
      </div>

      <section className="lf-final__cierre" aria-labelledby="cierre-titulo">
        <div className="lf-wrap lf-final__contenido">
          <p className="lf-label !text-[var(--lf-paper)]">
            <span className="lf-live">{CIERRE.etiqueta}</span>
          </p>
          <h2 id="cierre-titulo" className="lf-cierre__frase mt-5">
            {CIERRE.frase.antes} <span className="lf-it">{CIERRE.frase.enfasis}</span>
          </h2>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8 md:flex-row-reverse md:justify-start">
            <Cta />
            <div className="grid gap-2 md:justify-items-end">
              <p className="lf-label">{CTA.nota}</p>
              <Horarios className="!justify-start" />
            </div>
          </div>
        </div>
      </section>

      <footer className="lf-pie">
        <div className="lf-wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="lf-wordmark !text-[var(--lf-paper)]">{PIE.nombre}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link href={site.legal.privacyPath}>{PIE.privacidad}</Link>
            <Link href={site.legal.cookiesPath}>{PIE.cookies}</Link>
            <p>{PIE.copyright}</p>
          </div>
        </div>
      </footer>
      <AjusteFinal />
    </div>
  );
}
