import { cn } from "@/lib/cn";
import { EVENTO } from "../content";

type Grupo = { hora: string; paises: { codigo: string; nombre: string }[] };

/**
 * Hora de la clase en cada país, agrupando los que coinciden (mismo criterio
 * que el registro publicado). Se calcula en el servidor desde EVENTO.fechaISO,
 * así que no hay JavaScript ni salto de diseño.
 */
export function horariosPorPais(): Grupo[] {
  const fecha = new Date(EVENTO.fechaISO);
  const grupos: Grupo[] = [];
  for (const zona of EVENTO.zonas) {
    let hora: string;
    try {
      hora = new Intl.DateTimeFormat("es-AR", {
        hour: "numeric",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: zona.tz,
      })
        .format(fecha)
        .replace(/:00$/, "");
    } catch {
      continue;
    }
    const grupo = grupos.find((g) => g.hora === hora);
    if (grupo) grupo.paises.push(zona);
    else grupos.push({ hora, paises: [zona] });
  }
  return grupos;
}

export function Horarios({ className, variante = "lista" }: { className?: string; variante?: "lista" | "badges" }) {
  const grupos = horariosPorPais();
  if (variante === "badges") {
    /* Hero: cada horario en su propia ficha. Entran escalonadas y un brillo
       muy suave las recorre de a una (ver .lf-badges en el CSS). */
    return (
      <ul className={cn("lf-badges", className)} aria-label="Horario de la clase por país">
        {grupos.map((grupo, i) => (
          <li key={grupo.hora} className="lf-badge" style={{ "--b": i } as React.CSSProperties}>
            <abbr title={grupo.paises.map((p) => p.nombre).join(", ")} className="lf-badge__paises no-underline">
              {grupo.paises.map((p) => p.codigo).join(" · ")}
            </abbr>
            <b className="lf-badge__hora">{grupo.hora} h</b>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={cn("lf-horarios", className)} aria-label="Horario de la clase por país">
      {grupos.map((grupo) => (
        <li key={grupo.hora}>
          <abbr title={grupo.paises.map((p) => p.nombre).join(", ")} className="no-underline">
            {grupo.paises.map((p) => p.codigo).join(" · ")}
          </abbr>{" "}
          <b>{grupo.hora} h</b>
        </li>
      ))}
    </ul>
  );
}
