"use client";

import { useEffect } from "react";

/* Cuando se vuelve de un producto, el catálogo entra deslizándose desde la izquierda. */
export default function EntradaCatalogo() {
  useEffect(() => {
    if (sessionStorage.getItem("cat-volviendo")) {
      sessionStorage.removeItem("cat-volviendo");
      const el = document.getElementById("contenido-catalogo");
      if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.classList.add("cat-entra-catalogo");
        setTimeout(() => el.classList.remove("cat-entra-catalogo"), 600);
      }
    }
  }, []);
  return null;
}
