import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { reduceMotion } from "@/lib/tienda";

const AUMENTO = 2.2;

/**
 * Lupa para ver el frasco de cerca (etiqueta, tapa, detalles).
 * Un clic o un toque acerca justo donde tocaste; al mover el mouse o el dedo recorres el frasco.
 * Otro clic, salir con el mouse o Escape lo devuelve a su tamaño.
 */
export function Lupa({ nombre, children, className }: { nombre: string; children: ReactNode; className?: string }) {
  const boton = useRef<HTMLButtonElement>(null);
  const [cerca, setCerca] = useState(false);
  const inicio = useRef<{ x: number; y: number } | null>(null);
  const arrastro = useRef(false);

  // el punto se mide sobre la caja sin aumentar (el padre), en porcentaje
  const apuntar = (x: number, y: number, suave: boolean) => {
    const r = boton.current!.parentElement!.getBoundingClientRect();
    const px = Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100));
    const py = Math.min(100, Math.max(0, ((y - r.top) / r.height) * 100));
    gsap.to(boton.current, { transformOrigin: `${px}% ${py}%`, duration: suave && !reduceMotion() ? 0.35 : 0, ease: "power2.out", overwrite: "auto" });
  };
  const acercar = (v: boolean) => {
    setCerca(v);
    gsap.to(boton.current, { scale: v ? AUMENTO : 1, duration: reduceMotion() ? 0 : 0.55, ease: "power3.out", overwrite: "auto" });
  };

  // Escape aleja primero (se escucha en window para adelantarse al cierre de la ficha)
  useEffect(() => {
    if (!cerca) return;
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); acercar(false); } };
    window.addEventListener("keydown", tecla, true);
    return () => window.removeEventListener("keydown", tecla, true);
  }, [cerca]);

  const mover = (e: PointerEvent) => {
    if (!cerca) return;
    if (e.pointerType !== "mouse" && inicio.current && Math.hypot(e.clientX - inicio.current.x, e.clientY - inicio.current.y) > 8) arrastro.current = true;
    apuntar(e.clientX, e.clientY, e.pointerType === "mouse");
  };

  return (
    <button
      ref={boton}
      type="button"
      aria-label={cerca ? `Alejar el frasco de ${nombre}` : `Acercar el frasco de ${nombre}`}
      aria-pressed={cerca}
      onPointerDown={(e) => { inicio.current = { x: e.clientX, y: e.clientY }; arrastro.current = false; }}
      onPointerMove={mover}
      onPointerUp={() => (inicio.current = null)}
      onPointerLeave={(e) => e.pointerType === "mouse" && cerca && acercar(false)}
      onClick={(e) => {
        if (arrastro.current) return void (arrastro.current = false); // terminó de recorrer, no de tocar
        if (cerca) return acercar(false);
        // con teclado (sin posición) acerca al centro
        if (e.detail === 0) gsap.set(boton.current, { transformOrigin: "50% 45%" });
        else apuntar(e.clientX, e.clientY, false);
        acercar(true);
      }}
      // mientras está cerca, el dedo recorre el frasco en vez de pasar de perfume o mover la página
      onTouchStart={(e) => cerca && e.stopPropagation()}
      onTouchEnd={(e) => cerca && e.stopPropagation()}
      className={cn(
        "grid size-full rounded-2xl outline-offset-4 [grid-template:minmax(0,1fr)/minmax(0,1fr)]",
        cerca ? "cursor-zoom-out touch-none" : "cursor-zoom-in",
        className,
      )}
    >
      {children}
    </button>
  );
}
