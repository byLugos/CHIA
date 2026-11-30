// Video de bienvenida (ventana emergente de la portada).
//
// Cuando el video esté listo:
//   1. Guárdalo como public/videos/bienvenida-chia.mp4
//   2. Cambia videoListo a true.
// Mientras sea false, la ventana no aparece y el botón "Ver la bienvenida" no se muestra.
export const bienvenida = {
  videoListo: true,
  video: "/videos/bienvenida-chia.mp4",
  // Subtítulos en español (se editan con cualquier editor de texto)
  subtitulos: "/videos/bienvenida-chia.vtt",
  // Imagen que se ve antes de darle play
  portada: "/opengraph-image.jpg",
  titulo: "Bienvenido a CHIA",
  descripcion: "Conoce CHIA en 1 minuto",
};

export const EVENTO_VER_BIENVENIDA = "chia:ver-bienvenida";
export const EVENTO_ABRIR_COFRE = "chia:abrir-cofre";
