import Image from "next/image";
import Link from "next/link";
import PromoFondo from "./PromoFondo";
import { CATEGORIAS, VERSION_FOTOS } from "./catalogo";

// mosaico con una foto de cada tipo de juego
const MOSAICO = ["toro-tradicional", "reloj-devastador", "castillo-tobogan-5x3", "tobogan-campeones", "carrera-7x3", "tobogan-argentina"];

/* Banner del catálogo para la página principal: misma estética que el de la promo. */
export default function BannerCatalogo({ sinFondo = false }) {
  const todos = CATEGORIAS.flatMap((c) => c.productos);
  const fotos = MOSAICO.map((id) => todos.find((p) => p.id === id)).filter(Boolean);
  return (
    <section id="banner-catalogo" className={`promo relative ${sinFondo ? "" : "bg-black"} text-white overflow-hidden pt-16 font-roboto min-h-screen min-h-[100svh] flex flex-col`}>
      {!sinFondo && <PromoFondo />}
      <div className="relative flex-1 w-full max-w-7xl mx-auto px-5 md:px-12 py-4 sm:py-10 lg:py-16 flex flex-col lg:flex-row-reverse items-center justify-center gap-5 sm:gap-8 lg:gap-14">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <span className="cat-latido inline-flex items-center gap-2 bg-rojoprincipal text-white text-sm md:text-base font-bold uppercase tracking-widest px-4 py-1 rounded-sm shadow-[0_0_25px_rgba(213,20,53,0.8)]">
            <span className="promo-punto w-2 h-2 rounded-full bg-white"></span>
            Catálogo
          </span>
          <Link href="/catalogo?desde=inicio" className="block hover:opacity-90 transition-opacity">
            <h2 className="uppercase font-alfaSlabOne text-[clamp(1.1rem,6.9vw,1.55rem)] min-[400px]:text-[1.75rem] sm:text-5xl lg:text-[2.6rem] xl:text-[3.1rem] mt-3 lg:mt-5 leading-[1.2] tracking-wide">
              <span className="block whitespace-nowrap">Juegos mecánicos</span>
              <span className="block whitespace-nowrap">
                <span className="text-rojoprincipal">e</span> <span className="promo-brillo">inflables</span>
              </span>
            </h2>
          </Link>
          <span className="promo-linea block h-[2px] w-1/2 mx-auto lg:mx-0 my-2 lg:my-4"></span>
          <p className="text-sm sm:text-lg md:text-xl text-slate-200 font-light">
            Toros, relojes, castillos, toboganes, carreras de obstáculos y más. Elegí el modelo y el color, y consultanos por WhatsApp.
          </p>
          <div className="mt-4 sm:mt-5 flex flex-wrap justify-center lg:justify-start gap-3">
            {CATEGORIAS.map((c) => (
              <Link
                key={c.id}
                href={`/catalogo?desde=inicio#${c.id}`}
                className="uppercase tracking-widest text-xs sm:text-sm font-bold border border-white/40 rounded-full px-4 py-2 hover:bg-white hover:text-black transition"
              >
                {c.titulo.join(" ").trim()}
              </Link>
            ))}
          </div>
          <div className="mt-5 sm:mt-6 lg:mt-8">
            <Link href="/catalogo?desde=inicio" className="cat-boton promo-boton">
              <span className="cat-boton-sombra"></span>
              <span className="cat-boton-texto block border-2 border-rojoprincipal px-8 sm:px-10 py-1.5 sm:py-2 text-base sm:text-lg md:text-xl font-medium bg-black/40">
                Ver catálogo completo
              </span>
            </Link>
          </div>
        </div>

        <Link href="/catalogo?desde=inicio" aria-label="Ver catálogo" className="w-full lg:w-1/2 grid grid-cols-3 gap-2 sm:gap-3">
          {fotos.map((p, i) => (
            <div
              key={p.id}
              className={`banner-mosaico relative aspect-square ${i >= 3 ? "hidden sm:block" : ""} rounded-md overflow-hidden shadow-[0_0_30px_rgba(213,20,53,0.25)] ${i % 2 ? "translate-y-3 sm:translate-y-5" : ""}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <Image
                src={`${p.fotos[0].replace("/catalogo/", "/catalogo/tarjeta/")}?v=${VERSION_FOTOS}`}
                fill
                sizes="(min-width: 1024px) 18vw, 33vw"
                alt={p.nombre}
                className="object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
          ))}
        </Link>
      </div>
      {/* igual al "Ver más" del video: baja a lo que sigue en la página principal */}
      <a href="#1-Section" className="relative flex justify-center pb-[calc(3rem+env(safe-area-inset-bottom))] lg:pb-10">
        <span className="md:text-xl font-medium rounded text-white border p-2 hover:scale-110 transition-transform duration-300">
          Ver más
        </span>
      </a>
    </section>
  );
}
