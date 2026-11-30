"use client";

import { bienvenida, EVENTO_VER_BIENVENIDA } from "@/data/bienvenida";
import { cn } from "@/lib/utils";

// Botón "Ver la bienvenida": vuelve a abrir el video. No se muestra si el video no está listo.
export default function BotonVerBienvenida({ className }: { className?: string }) {
  if (!bienvenida.videoListo) return null;

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(EVENTO_VER_BIENVENIDA))}
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-brand underline-offset-4 hover:underline",
        className,
      )}
    >
      <span aria-hidden="true">▶</span> Ver la bienvenida (1 min)
    </button>
  );
}
