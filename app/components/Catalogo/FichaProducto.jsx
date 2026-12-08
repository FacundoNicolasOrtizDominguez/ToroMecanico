"use client";

import { useProducto, Galeria, SelectorColores, BotonWhatsapp } from "./Producto";
import SelloGarantia from "./SelloGarantia";

export default function FichaProducto({ producto, inicial = 0, promo = false }) {
  const { variante, foto, fotos, elegirVariante, irAFoto } = useProducto(producto, inicial);
  const color = producto.variantes[variante].colores[0];

  return (
    <div>
    <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] lg:grid-rows-[auto_1fr] gap-x-14 gap-y-4 md:gap-y-6 items-start font-roboto">
      {/* Título primero (en el celu va arriba de la foto; en la compu, a la derecha) */}
      <div className="flex flex-col lg:col-start-2 lg:row-start-1">
        {promo ? (
          <span className="cat-latido self-start inline-flex items-center gap-2 bg-rojoprincipal text-white text-sm font-bold uppercase tracking-widest px-4 py-1 rounded-sm shadow-[0_0_25px_rgba(213,20,53,0.8)]">
            <span className="promo-punto w-2 h-2 rounded-full bg-white"></span>
            Promo 2 en 1
          </span>
        ) : (
          <span className="text-sm tracking-widest uppercase text-rojoprincipal font-medium">
            {producto.categoria === "mecanicos" ? "Juego mecánico" : "Inflable"}
          </span>
        )}
        <h1 className={`font-alfaSlabOne mt-2 ${promo ? "uppercase tracking-wide leading-[1.2] text-[clamp(1.1rem,6.6vw,1.5rem)] min-[400px]:text-[1.7rem] sm:text-4xl lg:text-[2.1rem] xl:text-[2.5rem]" : "text-3xl md:text-5xl"}`}>
          {promo ? (
            <>
              <span className="block whitespace-nowrap">
                Toro mecánico <span className="promo-mas inline-block text-rojoprincipal">+</span>
              </span>
              <span className="promo-brillo block whitespace-nowrap">Reloj derribador</span>
            </>
          ) : (
            producto.nombre
          )}
        </h1>
        <span className={`h-[3px] w-[100px] my-3 md:my-4 ${promo ? "promo-linea" : "bg-rojosecundario"}`}></span>
      </div>

      <div className="relative lg:col-start-1 lg:row-start-1 lg:row-span-2">
        <div className="cat-bloque hidden md:block absolute -top-4 -left-4 w-1/2 h-1/2 rounded-md opacity-40 transition-colors duration-500" style={{ background: color }}></div>
        <SelloGarantia className="absolute z-30 top-2 right-2 md:-top-10 md:-right-8 w-[72px] h-[86px] md:w-[110px] md:h-[130px]" />
        <div className="relative">
          <Galeria
            producto={producto}
            fotos={fotos}
            variante={variante}
            foto={foto}
            irAFoto={irAFoto}
            sizes="(min-width: 1024px) 60vw, 100vw"
            alto="aspect-[4/3]"
            miniaturas
          />
        </div>
        {/* en el celu el selector va pegado a la foto, así se ven juntos sin bajar */}
        <div className="md:hidden mt-4">
          <SelectorColores producto={producto} variante={variante} onElegir={elegirVariante} oscuro={promo} />
        </div>
      </div>

      <div className="flex flex-col lg:col-start-2 lg:row-start-2">
        <p className={`${promo ? "text-slate-200" : "text-slate-700"} text-lg font-light leading-relaxed`}>{producto.descripcion}</p>

        <h2 className="text-xl font-bold mt-8 mb-3">Características</h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
          {producto.caracteristicas.map((c) => (
            <div key={c.label} className="border-l-2 border-rojoprincipal pl-3">
              <dt className={`${promo ? "text-slate-400" : "text-slate-500"} uppercase tracking-wider text-xs`}>{c.label}</dt>
              <dd className="font-medium text-lg">{c.valor}</dd>
            </div>
          ))}
        </dl>

        <div className="hidden md:block mt-8">
          <SelectorColores producto={producto} variante={variante} onElegir={elegirVariante} grande oscuro={promo} />
        </div>

        <div className="hidden md:block mt-8">
          <BotonWhatsapp producto={producto} variante={variante} clase="cat-boton-centrado" verde />
        </div>
        <p className={`hidden md:block text-sm ${promo ? "text-slate-400" : "text-slate-500"} mt-4`}>
          Tocá la foto para verla en grande. Consultanos por medidas especiales y otros colores.
        </p>
      </div>
    </div>
      {/* Celu: el botón acompaña al bajar y se queda al terminar el producto (no tapa lo de abajo) */}
      <div
        className={`md:hidden sticky bottom-0 z-40 -mx-6 mt-6 px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md shadow-[0_-6px_20px_rgba(0,0,0,.12)] ${
          promo ? "bg-black/85" : "bg-white/95"
        }`}
      >
        <BotonWhatsapp producto={producto} variante={variante} clase="cat-boton-centrado w-full" verde />
      </div>
      {/* en el celu la aclaración va después del botón, así el botón se queda antes */}
      <p className={`md:hidden text-sm ${promo ? "text-slate-400" : "text-slate-500"} mt-3 pb-10`}>
          Tocá la foto para verla en grande. Consultanos por medidas especiales y otros colores.
        </p>
    </div>
  );
}
