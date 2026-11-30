"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { bienvenida, EVENTO_ABRIR_COFRE, EVENTO_VER_BIENVENIDA } from "@/data/bienvenida";
import { asset } from "@/lib/rutas";

// Ventana emergente con el video de bienvenida (1 minuto).
// - Aparece sola la PRIMERA vez que alguien entra a la portada (no en cada visita).
// - Empieza sin sonido y con subtítulos; botón para activar el sonido.
// - Se puede omitir o cerrar (botón, Esc o clic fuera). Al cerrar o terminar,
//   se abre la caja de los tesoros.
// - Se vuelve a ver con el botón "Ver la bienvenida".
const CLAVE_VISTA = "chia-bienvenida-vista";

export default function BienvenidaVideo() {
  const pathname = usePathname();
  const dialogo = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [conSonido, setConSonido] = useState(false);
  const [error, setError] = useState(false);

  const abrir = useCallback(() => {
    const d = dialogo.current;
    if (!d || d.open) return;
    setConSonido(false);
    d.showModal();
    const v = video.current;
    if (v) {
      v.muted = true;
      v.currentTime = 0;
      v.play().catch(() => {}); // si el navegador no deja, queda el botón de play
    }
  }, []);

  // Se llama al cerrar por cualquier vía (botón, Esc, clic fuera o fin del video)
  const alCerrar = useCallback(() => {
    video.current?.pause();
    try {
      localStorage.setItem(CLAVE_VISTA, "1");
    } catch {}
    window.dispatchEvent(new Event(EVENTO_ABRIR_COFRE));
  }, []);

  useEffect(() => {
    if (!bienvenida.videoListo) return;
    window.addEventListener(EVENTO_VER_BIENVENIDA, abrir);

    let temporizador: number | undefined;
    let yaVista = true;
    try {
      yaVista = localStorage.getItem(CLAVE_VISTA) === "1";
    } catch {}
    if (pathname === "/" && !yaVista) temporizador = window.setTimeout(abrir, 700);

    return () => {
      window.removeEventListener(EVENTO_VER_BIENVENIDA, abrir);
      window.clearTimeout(temporizador);
    };
  }, [abrir, pathname]);

  if (!bienvenida.videoListo) return null;

  const activarSonido = () => {
    const v = video.current;
    if (!v) return;
    v.muted = false;
    setConSonido(true);
    v.play().catch(() => {});
  };

  return (
    <dialog
      ref={dialogo}
      onClose={alCerrar}
      onClick={(e) => {
        if (e.target === dialogo.current) dialogo.current?.close(); // clic fuera del video
      }}
      aria-labelledby="bienvenida-titulo"
      className="m-auto w-[min(94vw,980px)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-ink/75 backdrop:backdrop-blur-sm"
    >
      <div className="border-2 border-[#d9b45f] bg-board shadow-[8px_8px_0_rgb(0_0_0/0.25)]">
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
          <div>
            <h2 id="bienvenida-titulo" className="font-display text-lg font-bold text-brand-dark sm:text-xl">
              {bienvenida.titulo}
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
              {bienvenida.descripcion}
            </p>
          </div>
          <form method="dialog">
            <button
              className="inline-flex items-center gap-2 border border-line bg-board px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-ink transition-colors hover:border-brand hover:text-brand"
              autoFocus
            >
              Omitir <span aria-hidden="true">✕</span>
            </button>
          </form>
        </div>

        <div className="relative bg-ink">
          <video
            ref={video}
            className="block aspect-video w-full"
            src={asset(bienvenida.video)}
            poster={asset(bienvenida.portada)}
            controls
            playsInline
            muted
            preload="none"
            onEnded={() => dialogo.current?.close()}
            onError={() => setError(true)}
          >
            <track kind="subtitles" srcLang="es" label="Español" src={asset(bienvenida.subtitulos)} default />
          </video>

          {!conSonido && !error && (
            <button
              type="button"
              onClick={activarSonido}
              className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-brand-dark/90 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-board shadow-lg transition-colors hover:bg-brand"
            >
              <span aria-hidden="true">🔊</span> Activar sonido
            </button>
          )}

          {error && (
            <p className="absolute inset-0 flex items-center justify-center p-6 text-center font-mono text-xs uppercase tracking-widest text-board/80">
              No se pudo cargar el video. Revisa que exista public/videos/bienvenida-chia.mp4
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
