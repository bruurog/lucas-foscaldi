import { cn } from "@/lib/cn";
import { digitos, display, numeros, sans, script } from "./fonts";
import "./landing.css";

/*
  Layout de la landing "lucas-foscaldi": clase de ámbito y fuentes propias.
  Lo que se declare aquí no afecta a ninguna otra landing.

  La metadata va en cada página, no aquí, para que la página de gracias no
  herede el canonical de la landing.
*/
export default function LandingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={cn(
        "lp-lucas-foscaldi min-h-svh",
        display.variable,
        script.variable,
        numeros.variable,
        digitos.variable,
        sans.variable,
      )}
    >
      {children}
    </div>
  );
}
