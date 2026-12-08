"use client";

import Link from "next/link";
import { useProducto, Galeria, SelectorColores, BotonWhatsapp } from "./Producto";

export default function TarjetaProducto({ producto }) {
  const { variante, foto, fotos, focos, elegirVariante, irAFoto } = useProducto(producto);
  const color = producto.variantes[variante].colores[0];

  return (
    <article className="cat-tarjeta w-full relative bg-white rounded-md overflow-hidden border border-slate-200 flex flex-col font-roboto">
      <div className="relative">
        <div className="cat-bloque hidden md:block absolute -bottom-3 -right-3 w-1/3 h-2/3 rounded-md opacity-50 transition-colors duration-500" style={{ background: color }}></div>
        <div className="relative">
          <Galeria
            producto={producto}
            fotos={fotos}
            focos={focos}
            variante={variante}
            foto={foto}
            enlace={`/catalogo/${producto.id}`}
            irAFoto={irAFoto}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      </div>

      <div className="flex flex-col flex-grow p-5">
        <Link href={`/catalogo/${producto.id}`} className="hover:text-rojoprincipal transition-colors">
          <h3 className="text-2xl font-bold">{producto.nombre}</h3>
        </Link>
        <span className="h-[2px] bg-rojosecundario w-[80px] my-2"></span>
        <p className="text-slate-600 font-light">{producto.descripcion}</p>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 text-sm">
          {producto.caracteristicas.map((c) => (
            <div key={c.label} className="border-l-2 border-rojoprincipal pl-2">
              <dt className="text-slate-500 uppercase tracking-wider text-[11px]">{c.label}</dt>
              <dd className="font-medium">{c.valor}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5">
          <SelectorColores producto={producto} variante={variante} onElegir={elegirVariante} />
        </div>

        <div className="mt-auto pt-6 flex flex-col gap-3">
          <BotonWhatsapp producto={producto} variante={variante} clase="w-full" />
          <Link
            href={`/catalogo/${producto.id}`}
            className="cat-chip self-center text-sm tracking-widest uppercase text-slate-600 hover:text-black"
          >
            Ver más detalles
          </Link>
        </div>
      </div>
    </article>
  );
}
