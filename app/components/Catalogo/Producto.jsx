"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import WhatsIcon from "@/public/icons/whatsapp";
import { linkWhatsapp, SITIO, VERSION_FOTOS } from "./catalogo";

/* Estado de una tarjeta o ficha: combinación elegida y foto visible DENTRO de esa combinación.
   Solo se muestran las fotos del color elegido, para que nadie vea un color que no eligió. */
export function useProducto(producto, inicial = 0) {
  const [variante, setVariante] = useState(inicial);
  const [pos, setPos] = useState(0);
  const fotos = producto.variantes[variante].fotos.map((i) => `${producto.fotos[i]}?v=${VERSION_FOTOS}`);
  const focos = producto.variantes[variante].fotos.map((i) => producto.focos?.[i]);
  const elegirVariante = (i) => {
    setVariante(i);
    setPos(0);
  };
  const irAFoto = useCallback(
    (k) => setPos(((k % fotos.length) + fotos.length) % fotos.length),
    [fotos.length]
  );
  return { variante, foto: pos, fotos, focos, elegirVariante, irAFoto };
}

/* Circulito con los colores de la combinación (porciones iguales). */
export function Muestra({ colores, tam = 32, elegida }) {
  const n = colores.length;
  const fondo =
    n === 1
      ? colores[0]
      : `conic-gradient(${colores.map((c, i) => `${c} ${(i * 360) / n}deg ${((i + 1) * 360) / n}deg`).join(", ")})`;
  return (
    <span
      className={`cat-color inline-block rounded-full border border-slate-300 ${elegida ? "elegido" : ""}`}
      style={{ width: tam, height: tam, background: fondo }}
    />
  );
}

export function SelectorColores({ producto, variante, onElegir, grande, oscuro }) {
  const v = producto.variantes[variante];
  return (
    <div>
      <span className={`text-sm ${oscuro ? "text-slate-300" : "text-slate-500"}`}>
        {producto.categoria === "mecanicos" ? "Color del inflable" : "Colores"}:{" "}
        <b key={v.nombre} className={`cat-nombre-color inline-block ${oscuro ? "text-white" : "text-black"}`}>{v.nombre}</b>
      </span>
      <div className="flex flex-wrap gap-3 mt-2" role="radiogroup" aria-label={`Colores de ${producto.nombre}`}>
        {producto.variantes.map((x, i) => (
          <button
            key={x.nombre}
            type="button"
            role="radio"
            aria-checked={i === variante}
            aria-label={x.nombre}
            title={x.nombre}
            onClick={() => onElegir(i)}
            className="rounded-full"
          >
            <Muestra colores={x.colores} tam={grande ? 40 : 32} elegida={i === variante} />
          </button>
        ))}
      </div>
      {producto.categoria === "mecanicos" && (
        <p className={`text-xs ${oscuro ? "text-slate-400" : "text-slate-500"} mt-2`}>El toro es siempre negro; los colores son del inflable.</p>
      )}
    </div>
  );
}

export function BotonWhatsapp({ producto, variante, clase = "", verde = false }) {
  const v = producto.variantes[variante];
  // el link lleva al producto con el color elegido: en WhatsApp se ve como tarjeta con la foto de ese color
  const link = `${SITIO}/catalogo/${producto.id}?color=${variante + 1}`;
  const mensaje = `¡Hola! Quiero consultar por: ${producto.nombre}, colores ${v.nombre.toLowerCase()}.
${link}`;
  return (
    <a href={linkWhatsapp(mensaje)} target="_blank" rel="noopener noreferrer" className={`cat-boton ${clase}`}>
      <span className="cat-boton-sombra" style={verde ? { background: "#128C7E" } : undefined}></span>
      <span
        className={`cat-boton-texto flex items-center justify-center gap-2 border-2 font-medium py-2 px-4 min-[360px]:px-6 text-base min-[360px]:text-lg whitespace-nowrap ${
          verde ? "border-[#1ebe5d] bg-[#25D366] text-white font-bold" : "border-rojoprincipal text-rojoprincipal bg-white"
        }`}
      >
        <WhatsIcon />
        Consultar por WhatsApp
      </span>
    </a>
  );
}

/* Deslizar el dedo a izquierda o derecha para pasar de foto. Si hubo deslizamiento,
   el toque no cuenta como clic (así no abre el producto ni la foto en grande). */
function useDeslizar(siguiente, anterior) {
  const inicio = useRef(null);
  const movido = useRef(false);
  return {
    onTouchStart: (e) => {
      const t = e.touches[0];
      inicio.current = { x: t.clientX, y: t.clientY };
      movido.current = false;
    },
    onTouchEnd: (e) => {
      if (!inicio.current) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - inicio.current.x, dy = t.clientY - inicio.current.y;
      inicio.current = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        movido.current = true;
        dx < 0 ? siguiente() : anterior();
        setTimeout(() => (movido.current = false), 400);
      }
    },
    onClickCapture: (e) => {
      if (movido.current) { e.preventDefault(); e.stopPropagation(); }
    },
  };
}

const flecha =
  "absolute top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-rojoprincipal hover:scale-110 transition";

/* Fotos del color elegido, con flechas y puntitos.
   Con `enlace` (tarjetas del catálogo) la foto lleva a la página del producto.
   Sin `enlace` (página del producto) la foto se abre en grande con el fondo difuminado. */
export function Galeria({ producto, fotos, focos = [], foto, irAFoto, variante, sizes, alto = "aspect-[4/3]", miniaturas, enlace }) {
  const [visor, setVisor] = useState("cerrado"); // cerrado | abierto | cerrando
  const gestos = useDeslizar(() => irAFoto(foto + 1), () => irAFoto(foto - 1));
  const abierto = visor !== "cerrado";
  const cerrar = useCallback(() => {
    setVisor("cerrando");
    setTimeout(() => setVisor("cerrado"), 250);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const tecla = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") irAFoto(foto + 1);
      if (e.key === "ArrowLeft") irAFoto(foto - 1);
    };
    window.addEventListener("keydown", tecla);
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", tecla);
      document.body.style.overflow = antes;
    };
  }, [abierto, foto, irAFoto, cerrar]);

  return (
    <div>
      <div className={`relative ${alto} overflow-hidden bg-slate-100 rounded-md group touch-pan-y`} {...(fotos.length > 1 ? gestos : {})}>
        {/* key por color: al cambiar de color las fotos entran con animación */}
        <div key={variante} className="cat-cambio-color absolute inset-0">
          {fotos.map((src, k) =>
            enlace ? (
              /* vista previa ya recortada y centrada en el inflable (catalogo_agustin/tarjetas.py) */
              <Image
                key={src}
                src={src.replace("/catalogo/", "/catalogo/tarjeta/")}
                fill
                sizes={sizes}
                alt={`${producto.nombre} — foto ${k + 1}`}
                className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                  k === foto ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
              />
            ) : (
              /* En la página del producto la foto entra entera (sirve para las verticales)
                 y detrás va la misma foto ampliada y difuminada para llenar el marco. */
              <div
                key={src}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  k === foto ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
              >
                <Image src={src} fill sizes="40vw" alt="" aria-hidden="true" className="object-cover scale-125 blur-2xl brightness-75" />
                <Image src={src} fill sizes={sizes} alt={`${producto.nombre} — foto ${k + 1}`} className="object-contain drop-shadow-2xl" />
              </div>
            )
          )}
        </div>
        {enlace ? (
          <Link href={enlace} aria-label={`Ver ${producto.nombre}`} className="absolute inset-0 z-10" />
        ) : (
          <button
            type="button"
            aria-label="Ver foto en grande"
            onClick={() => setVisor("abierto")}
            className="absolute inset-0 z-10 cursor-zoom-in"
          />
        )}
        {fotos.length > 1 && (
          <>
            <button type="button" aria-label="Foto anterior" onClick={() => irAFoto(foto - 1)} className={`${flecha} left-2 w-9 h-9 text-xl`}>‹</button>
            <button type="button" aria-label="Foto siguiente" onClick={() => irAFoto(foto + 1)} className={`${flecha} right-2 w-9 h-9 text-xl`}>›</button>
            <div className="absolute bottom-2 left-0 right-0 z-20 flex justify-center gap-1.5">
              {fotos.map((_, k) => (
                <button
                  key={k}
                  type="button"
                  aria-label={`Ver foto ${k + 1}`}
                  onClick={() => irAFoto(k)}
                  className={`h-2 rounded-full transition-all duration-300 ${k === foto ? "w-5 bg-rojoprincipal" : "w-2 bg-white/80"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {miniaturas && fotos.length > 1 && (
        <div key={variante} className="cat-cambio-color flex gap-2 mt-3 overflow-x-auto p-1">
          {fotos.map((src, k) => (
            <button
              key={src}
              type="button"
              onClick={() => irAFoto(k)}
              aria-label={`Ver foto ${k + 1}`}
              className={`relative w-20 h-16 flex-shrink-0 rounded overflow-hidden border-2 transition duration-300 ${
                k === foto ? "border-rojoprincipal scale-105" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={src} fill sizes="80px" alt="" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {abierto && (
        <div
          className={`cat-visor ${visor === "cerrando" ? "cerrando" : ""} fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4`}
          role="dialog"
          aria-modal="true"
          aria-label={`Fotos de ${producto.nombre}`}
          onClick={cerrar}
        >
          <div className="cat-visor-caja relative w-full max-w-5xl h-[80vh] touch-pan-y" onClick={(e) => e.stopPropagation()} {...(fotos.length > 1 ? { onTouchStart: gestos.onTouchStart, onTouchEnd: gestos.onTouchEnd } : {})}>
            <Image
              key={fotos[foto]}
              src={fotos[foto]}
              fill
              sizes="100vw"
              alt={`${producto.nombre} — foto ${foto + 1}`}
              className="cat-visor-foto object-contain"
            />
            {fotos.length > 1 && (
              <>
                <button type="button" aria-label="Foto anterior" onClick={() => irAFoto(foto - 1)} className={`${flecha} left-0 md:-left-14 w-12 h-12 text-3xl`}>‹</button>
                <button type="button" aria-label="Foto siguiente" onClick={() => irAFoto(foto + 1)} className={`${flecha} right-0 md:-right-14 w-12 h-12 text-3xl`}>›</button>
              </>
            )}
            <span className="absolute -bottom-9 left-0 right-0 text-center text-white font-roboto text-sm">
              {foto + 1} / {fotos.length}
            </span>
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={cerrar}
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 text-black text-2xl flex items-center justify-center hover:bg-rojoprincipal hover:text-white hover:rotate-90 transition duration-300"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
