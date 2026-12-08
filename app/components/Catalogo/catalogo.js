// Datos del catálogo, sacados del catálogo de WhatsApp de Agustín (sin precios, sin repetidos).
// productos.json lo arma catalogo_agustin/armar_web.py.
import PRODUCTOS from "./productos.json";

export const WHATSAPP = "542615782398";
// cambiar cuando se reemplazan fotos, así los navegadores no muestran las viejas guardadas
export const VERSION_FOTOS = "3";
export const SITIO = "https://www.juegosinflables.com.ar";

export const PROMO = {
  etiqueta: "Promo 2 en 1",
  titulo: "Toro mecánico + Reloj derribador",
  bajada: "El más completo y rentable: toro mecánico y reloj devastador en un solo paquete. Más juegos con menos inversión.",
  imagen:
    "https://res.cloudinary.com/darvfxd1u/image/upload/v1743191822/iwb93tcgt8jeqrssqrhi.png",
  puntos: ["Reloj para hasta 8 jugadores", "Toro apto para niños y adultos", "Garantía de 1 año"],
};



export const CATEGORIAS = [
  {
    id: "mecanicos",
    titulo: ["Juegos", "mecánicos"],
    bajada: "Toros y relojes fabricados por nosotros, con garantía de un año.",
    productos: PRODUCTOS.filter((p) => p.categoria === "mecanicos"),
  },
  {
    id: "inflables",
    titulo: ["", "Inflables"],
    bajada: "Lona Zonda 900 con doble costura reforzada. La turbina viene incluida.",
    productos: PRODUCTOS.filter((p) => p.categoria === "inflables"),
  },
];

export function linkWhatsapp(texto) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export const PRODUCTOS_TODOS = PRODUCTOS;
export function buscarProducto(id) {
  return PRODUCTOS.find((p) => p.id === id);
}
