import Image from "next/image";
import Link from "next/link";
import { PROMO, PRODUCTOS_TODOS, linkWhatsapp } from "./catalogo";
import PromoCarrusel from "./PromoCarrusel";
import PromoFondo from "./PromoFondo";

// las mismas fotos del Toro + Reloj que aparecen en el catálogo
// página de la promo (el producto Toro + Reloj del catálogo)
const PAGINA_PROMO = "/catalogo/toro-reloj";
const FOTOS_PROMO = PRODUCTOS_TODOS.find((p) => p.id === "toro-reloj")?.fotos ?? [];




/* enInicio: en la página principal va después del video (sin lugar para la barra de arriba)
   y el botón de abajo baja al banner del catálogo. */
export default function PromoBanner({ enInicio = false, sinFondo = false }) {
  const mensaje = `¡Hola! Quiero consultar por la promo 2 en 1: ${PROMO.titulo}.`;
  return (
    <section id={enInicio ? "banner-promo" : undefined} className={`promo relative ${sinFondo ? "" : "bg-black"} text-white overflow-hidden pt-16 font-roboto min-h-screen min-h-[100svh] flex flex-col`}>
      {/* Fondo animado: luces rojas que se mueven, franjas diagonales, grilla y chispas que suben */}
      {!sinFondo && <PromoFondo />}

      <div className="relative flex-1 w-full max-w-7xl mx-auto px-5 md:px-12 py-4 lg:py-12 flex flex-col lg:flex-row items-center justify-center gap-4 sm:gap-8 lg:gap-14">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <span className="cat-entrada cat-latido inline-flex items-center gap-2 bg-rojoprincipal text-white text-sm md:text-base font-bold uppercase tracking-widest px-4 py-1 rounded-sm shadow-[0_0_25px_rgba(213,20,53,0.8)]">
            <span className="promo-punto w-2 h-2 rounded-full bg-white"></span>
            {PROMO.etiqueta}
          </span>
          {/* dos renglones: "Toro mecánico +" y "Reloj derribador", sin cortar palabras */}
          <Link href={PAGINA_PROMO} className="block hover:opacity-90 transition-opacity" aria-label="Ver la promo Toro mecánico + Reloj derribador">
          <h1 className="cat-entrada-2 uppercase font-alfaSlabOne text-[clamp(1.1rem,6.9vw,1.55rem)] min-[400px]:text-[1.75rem] sm:text-5xl lg:text-[2.6rem] xl:text-[3.1rem] mt-3 lg:mt-5 leading-[1.2] tracking-wide">
            <span className="block whitespace-nowrap">
              Toro mecánico <span className="promo-mas inline-block text-rojoprincipal">+</span>
            </span>
            <span className="promo-brillo block whitespace-nowrap">Reloj derribador</span>
          </h1>
          </Link>
          <span className="promo-linea cat-entrada-2 block h-[2px] w-1/2 mx-auto lg:mx-0 my-2 lg:my-4"></span>
          <p className="cat-entrada-3 text-sm sm:text-lg md:text-xl text-slate-200 font-light">{PROMO.bajada}</p>
          <ul className="cat-entrada-3 mt-5 space-y-2 text-slate-100 hidden sm:inline-block text-left">
            {PROMO.puntos.map((p, i) => (
              <li key={p} className="promo-punto-lista flex items-center gap-3" style={{ animationDelay: `${0.9 + i * 0.15}s` }}>
                <span className="w-5 h-5 rounded-full bg-rojoprincipal flex items-center justify-center text-xs">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <div className="cat-entrada-3 mt-4 lg:mt-8">
            <a href={linkWhatsapp(mensaje)} target="_blank" rel="noopener noreferrer" className="cat-boton promo-boton">
              <span className="cat-boton-sombra"></span>
              <span className="cat-boton-texto block border-2 border-rojoprincipal px-8 sm:px-10 py-1.5 sm:py-2 text-base sm:text-lg md:text-xl font-medium bg-black/40">
                Consultar la promo
              </span>
            </a>
          </div>
        </div>

        <div className="w-full max-w-[min(100%,calc((100svh-490px)*1.78))] sm:max-w-none lg:w-1/2 relative cat-entrada-2 mb-[16vw] sm:mb-24 md:mb-32">
          <div className="hidden md:block absolute -bottom-4 -right-4 w-2/3 h-2/3 bg-rojoprincipal opacity-50 rounded-md"></div>
          {/* Foto fija: todo lo que incluye la promo */}
          <Link href={PAGINA_PROMO} aria-label="Ver la promo" className="promo-foto group relative z-10 block rounded-md overflow-hidden shadow-[0_0_60px_rgba(213,20,53,0.35)]">
            <Image
              src={PROMO.imagen}
              width={3992}
              height={2248}
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              alt="Todo lo que incluye la promo: toro mecánico, reloj derribador, inflables y tablero"
              className="w-full transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white text-xs md:text-sm uppercase tracking-widest px-3 py-1 rounded-sm border-l-2 border-rojoprincipal">
              Todo lo que incluye
            </span>
          </Link>
          {/* Segunda ventana: fotos del juego armado que van cambiando */}
          <div className="promo-ventana absolute z-20 top-[58%] sm:top-[78%] -right-1 sm:right-3 md:-right-8 w-[27%] sm:w-[34%] md:w-[26%] aspect-[3/4] rounded-md overflow-hidden border-4 border-white shadow-2xl">
            <PromoCarrusel fotos={FOTOS_PROMO} enlace={PAGINA_PROMO} />
          </div>
          {/* Sello giratorio "2 en 1" */}
          <div className="absolute z-30 -top-6 -left-4 md:-top-8 md:-left-8 w-24 h-24 md:w-32 md:h-32">
          <div className="promo-sello relative w-full h-full">
            <span className="promo-sello-borde absolute inset-0 rounded-full"></span>
            <span className="absolute inset-2 rounded-full bg-rojoprincipal flex flex-col items-center justify-center leading-none shadow-xl">
              <b className="font-alfaSlabOne text-2xl md:text-3xl">2 en 1</b>
              <span className="text-[10px] md:text-xs uppercase tracking-widest mt-1">juegos</span>
            </span>
          </div>
          </div>
        </div>
      </div>
      <a href={enInicio ? "#banner-catalogo" : "#categorias"} className="relative flex justify-center pb-[calc(3rem+env(safe-area-inset-bottom))] lg:pb-8">
        <span className="text-white border p-2 px-4 rounded hover:scale-110 hover:bg-white hover:text-black transition duration-300 uppercase tracking-widest text-sm">
          Ver catálogo <span className="promo-bajar">↓</span>
        </span>
      </a>
    </section>
  );
}
