import Image from "next/image";
import Link from "next/link";
import { PROMO } from "./catalogo";
import PromoFondo from "./PromoFondo";

// Versión compacta del banner de la promo: se muestra arriba del catálogo
// cuando se llega desde el inicio, para que la promo siempre esté a la vista.
export default function PromoFranja() {
  return (
    <section className="promo relative bg-black text-white [overflow:clip] pt-16 font-roboto">
      <PromoFondo />
      <Link
        href="/catalogo/toro-reloj"
        aria-label="Ver la promo Toro mecánico + Reloj derribador"
        className="relative z-10 max-w-7xl mx-auto px-5 md:px-12 py-4 md:py-6 flex items-center gap-4 md:gap-8 group"
      >
        <div className="relative shrink-0 w-[38%] max-w-[260px] aspect-[16/10] rounded-md overflow-hidden shadow-[0_0_40px_rgba(213,20,53,0.4)]">
          <Image src={PROMO.imagen} alt={PROMO.titulo} fill sizes="260px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="cat-latido inline-flex items-center gap-2 bg-rojoprincipal text-white text-[10px] md:text-sm font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-sm shadow-[0_0_20px_rgba(213,20,53,0.8)]">
            <span className="promo-punto w-1.5 h-1.5 rounded-full bg-white"></span>
            {PROMO.etiqueta}
          </span>
          <p className="uppercase font-alfaSlabOne text-[0.95rem] min-[400px]:text-lg md:text-3xl leading-tight tracking-wide mt-1.5">
            Toro mecánico <span className="promo-mas inline-block text-rojoprincipal">+</span>{" "}
            <span className="promo-brillo">Reloj derribador</span>
          </p>
          <span className="inline-flex items-center gap-1 mt-1.5 text-xs md:text-base font-bold uppercase tracking-wider text-rojoprincipal group-hover:text-white transition-colors">
            Ver la promo <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>
    </section>
  );
}
