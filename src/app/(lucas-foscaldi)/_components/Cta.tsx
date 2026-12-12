import { cn } from "@/lib/cn";
import { ANCLAS, CTA } from "../content";

/**
 * El único llamado a la acción de la página: siempre lleva al mismo
 * formulario (#registro). Es un enlace porque navega dentro de la página.
 */
export function Cta({ className, variante }: { className?: string; variante?: "claro" | "oscuro" }) {
  return (
    <a href={`#${ANCLAS.registro}`} className={cn("lf-cta", variante === "oscuro" && "lf-cta--dark", className)}>
      {CTA.texto}
      <span className="lf-cta__arrow" aria-hidden="true" />
    </a>
  );
}
