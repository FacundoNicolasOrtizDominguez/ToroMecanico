"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Pausa las animaciones de los fondos (.promo) cuando no se ven, y bloquea
// arrastrar o guardar imágenes (clic derecho en PC, mantener apretado en celu).
export default function PausarAnimaciones() {
  const ruta = usePathname();

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.target.classList.toggle("promo-pausada", !e.isIntersecting)),
      { rootMargin: "100px 0px" }
    );
    document.querySelectorAll(".promo").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ruta]);

  // celulares lentos: mientras la persona baja por la página se miden los cuadros; si hay muchos saltos,
  // se apagan los adornos que se mueven solos (queda guardado para el resto de la visita)
  useEffect(() => {
    const html = document.documentElement;
    if (sessionStorage.getItem("modo-liviano") === "1") { html.classList.add("modo-liviano"); return; }
    let midiendo = false, id, ultimo, saltos = 0, cuadros = 0, inicio;
    const cuadro = (t) => {
      if (ultimo !== undefined) { cuadros++; if (t - ultimo > 40) saltos++; }
      ultimo = t;
      if (t - inicio < 3000) { id = requestAnimationFrame(cuadro); return; }
      midiendo = false;
      if (cuadros > 20 && saltos / cuadros > 0.12) {
        html.classList.add("modo-liviano");
        sessionStorage.setItem("modo-liviano", "1");
        window.removeEventListener("scroll", alBajar);
      }
      saltos = 0; cuadros = 0; ultimo = undefined;
    };
    const alBajar = () => {
      if (midiendo || html.classList.contains("modo-liviano")) return;
      midiendo = true; inicio = performance.now(); id = requestAnimationFrame(cuadro);
    };
    window.addEventListener("scroll", alBajar, { passive: true });
    return () => { window.removeEventListener("scroll", alBajar); cancelAnimationFrame(id); };
  }, []);

  useEffect(() => {
    const bloquear = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      // fotos, logos, íconos, videos y fondos con imagen, en cualquier parte de la página
      const esImagen = t.closest("img, svg, video, picture, canvas") || getComputedStyle(t).backgroundImage.includes("url(");
      if (esImagen || e.type === "dragstart") e.preventDefault();
    };
    document.addEventListener("contextmenu", bloquear);
    document.addEventListener("dragstart", bloquear);
    return () => {
      document.removeEventListener("contextmenu", bloquear);
      document.removeEventListener("dragstart", bloquear);
    };
  }, []);

  return null;
}
