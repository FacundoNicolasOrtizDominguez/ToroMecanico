"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* Ventanita que se superpone a la foto fija del kit y va pasando las fotos
   del Toro + Reloj armado (las mismas del catálogo). */
export default function PromoCarrusel({ fotos, enlace, cada = 3500 }) {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);

  useEffect(() => {
    if (pausa || fotos.length < 2) return;
    const t = setTimeout(() => setI((x) => (x + 1) % fotos.length), cada);
    return () => clearTimeout(t);
  }, [i, pausa, cada, fotos.length]);

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-black"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
    >
      {fotos.map((src, k) => (
        <div
          key={src}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${k === i ? "opacity-100 scale-100" : "opacity-0 scale-110"}`}
          aria-hidden={k !== i}
        >
          <Image src={src} fill sizes="(min-width: 1024px) 20vw, 40vw" alt="Toro mecánico y reloj derribador armados" className={`object-cover ${k === i ? "promo-kenburns" : ""}`} />
        </div>
      ))}
      {enlace && <Link href={enlace} aria-label="Ver la promo" className="absolute inset-0 z-[5]" />}
      <span className="pointer-events-none absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent text-white text-[10px] md:text-xs uppercase tracking-widest px-2 pt-1.5 pb-4">
        Así queda armado
      </span>
      <div className="absolute bottom-1.5 left-0 right-0 z-10 flex justify-center gap-1">
        {fotos.map((src, k) => (
          <button
            key={src}
            type="button"
            aria-label={`Ver foto ${k + 1}`}
            onClick={() => setI(k)}
            className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-4 bg-rojoprincipal" : "w-1.5 bg-white/70"}`}
          />
        ))}
      </div>
    </div>
  );
}
