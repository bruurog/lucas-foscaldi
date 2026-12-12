import Image from "next/image";
import { CTA, EVENTO, HERO } from "../content";
import { Cta } from "../_components/Cta";
import { Horarios } from "../_components/Horarios";
import { CifraContador } from "../_components/CifraContador";
import { Grano } from "../_components/Grano";
import escena from "../_assets/escena-estudio.webp";

/*
  1 · Hero. La promesa es el elemento dominante: "USD 10.000" funciona como
  pieza tipográfica arquitectónica, enmarcada por la escena del estudio (Lucas
  trabajando a la izquierda, caminando a la derecha) en blanco y negro.

  El titular es texto real (LCP rápido); la foto de fondo es decorativa.
*/
export function Hero() {
  const t = HERO.titulo;
  return (
    <section className="lf-hero" data-barra aria-label="Presentación de la masterclass">
      <div className="lf-hero__bg" aria-hidden="true">
        <Image src={escena} alt="" fill sizes="100vw" quality={85} className="lf-bn" fetchPriority="high" loading="eager" />
      </div>
      <div className="lf-hero__veil" aria-hidden="true" />
      <Grano />

      <div className="lf-wrap">
        <div className="lf-hero__top">
          <p className="lf-wordmark">{HERO.marca}</p>
          <p className="lf-label !text-[var(--lf-paper)] hidden sm:block">
            <span className="lf-live">{EVENTO.modalidad}</span>
          </p>
        </div>
      </div>

      <div className="lf-wrap lf-hero__body">
        <p className="lf-hero__meta lf-label lf-in-fade">
          <span className="!text-[var(--lf-paper)]">
            {EVENTO.fechaCorta} · {EVENTO.hora}
          </span>
          <span className="lf-live sm:hidden !text-[var(--lf-paper)]">{EVENTO.modalidad}</span>
          <span>{EVENTO.precio}</span>
        </p>

        <h1 className="lf-titular">
          <span className="lf-titular__linea lf-in" style={{ "--i": 0 } as React.CSSProperties}>
            {t.antes}
          </span>
          {" "}
          <span className="lf-titular__cifra lf-in" style={{ "--i": 1 } as React.CSSProperties}>
            <span className="lf-titular__usd">USD</span>{" "}
            <CifraContador valor={Number(t.cifra.replace(/\D/g, ""))} />
          </span>
          {" "}
          <span className="lf-titular__linea lf-titular__linea--doble lf-in" style={{ "--i": 2 } as React.CSSProperties}>
            <span>{t.medio[0]}</span> <span>{t.medio[1]}</span>
          </span>
          {" "}
          <span className="lf-titular__enfasis lf-in" style={{ "--i": 3 } as React.CSSProperties}>
            {t.enfasis}
          </span>
        </h1>

        <p className="lf-hero__bajada lf-lead lf-in-fade" style={{ "--i": 4 } as React.CSSProperties}>
          {HERO.bajada.antes} <strong>{HERO.bajada.destacado}</strong>
        </p>

        <div className="lf-hero__accion lf-in-fade" style={{ "--i": 5 } as React.CSSProperties}>
          <Cta />
          <p className="lf-label">{CTA.nota}</p>
          <Horarios />
        </div>
      </div>
    </section>
  );
}
