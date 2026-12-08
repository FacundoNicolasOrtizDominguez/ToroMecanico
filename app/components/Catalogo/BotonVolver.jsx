"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/* Botón redondo con flecha para volver al catálogo: la página se va hacia el costado y después navega. */
export default function BotonVolver({ href, oscuro }) {
  const router = useRouter();
  // al irse de la página del producto (con este botón o con el "atrás" del celu) el catálogo entra animado
  useEffect(() => () => sessionStorage.setItem("cat-volviendo", "1"), []);
  const volver = (e) => {
    e.preventDefault();
    const pagina = document.getElementById("pagina-producto");
    if (pagina && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pagina.classList.add("cat-saliendo");
      setTimeout(() => router.push(href), 330);
    } else router.push(href);
  };
  return (
    <a
      href={href}
      onClick={volver}
      aria-label="Volver al catálogo"
      className={`cat-volver group hidden md:inline-flex items-center gap-3 mb-8 font-roboto text-sm uppercase tracking-widest ${
        oscuro ? "text-white" : "text-black"
      }`}
    >
      <span className="cat-volver-flecha w-11 h-11 rounded-full bg-rojoprincipal text-white flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(213,20,53,.6)] transition-shadow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </span>
      <span className="font-bold">Volver</span>
    </a>
  );
}
