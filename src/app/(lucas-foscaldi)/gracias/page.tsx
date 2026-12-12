import type { Metadata } from "next";
import Link from "next/link";
import { noindexMetadata } from "@/lib/seo";
import { THANKS } from "../content";
import { Contador } from "../_components/Contador";

/*
  Página de gracias del proyecto: siempre noindex y fuera del sitemap.

  Hoy el formulario lleva a la página de gracias publicada
  (LANDING.thanksPath = https://foscaldi.com/gracias), que tiene los pasos y
  regalos completos. Esta versión, con el mismo contenido esencial, queda lista
  por si el sitio se publica sin GHL (cambiar thanksPath a "/gracias").

  La conversión NO se dispara aquí: ya se envió en el formulario.
*/

export const metadata: Metadata = noindexMetadata(THANKS.metaTitle);

export default function ThanksPage() {
  return (
    <main className="flex min-h-svh items-center py-24">
      <div className="lf-wrap max-w-[46rem] text-center">
        <p className="lf-label">
          <span className="lf-live">{THANKS.etiqueta}</span>
        </p>
        <h1 className="lf-h2 mt-6">
          {THANKS.titulo.antes} <span className="lf-it">{THANKS.titulo.enfasis}</span>
        </h1>
        <p className="lf-lead mx-auto mt-6 max-w-[34rem]">{THANKS.cuerpo}</p>

        <ol className="mt-12 grid gap-4 text-left sm:grid-cols-2">
          {THANKS.pasos.map((paso, i) => (
            <li key={paso.titulo} className="grid gap-3 border border-[var(--lf-line)] p-6">
              <p className="lf-label">Paso {i + 1}</p>
              <p className="lf-h3 !text-[1.6rem]">{paso.titulo}</p>
              <p className="lf-body">{paso.texto}</p>
              <a href={paso.enlace.href} target="_blank" rel="noopener noreferrer" className="lf-cta mt-2 !text-[0.75rem]">
                {paso.enlace.label}
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
          ))}
        </ol>

        <Contador className="mx-auto mt-12 max-w-[26rem]" />

        <p className="lf-body mt-10">{THANKS.despedida}</p>
        <Link href="/" className="lf-label mt-10 inline-block underline underline-offset-4">
          {THANKS.volver}
        </Link>
      </div>
    </main>
  );
}
