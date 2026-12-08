/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { useState, useEffect } from "react";
import React from "react";
import "./module.css";
import Image from "next/image";
import { CATEGORIAS } from "../Catalogo/catalogo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenProducts, setIsOpenProducts] = useState(false);
  const [catalogoAbierto, setCatalogoAbierto] = useState(false);
  const [seccionAbierta, setSeccionAbierta] = useState(null);
  const [isOpenProductsMid, setisOpenProductsMid] = useState(false);
  const [screenSize, setScreenSize] = useState({ width: 0, height: 0 });

  const logoTexas =
    "https://res.cloudinary.com/darvfxd1u/image/upload/v1743191817/dslzyerkgnwwudllhomb.png";

  const toggleMenu = () => setIsOpen(!isOpen);

  // celu: con el menú a pantalla completa, la página de atrás no se mueve
  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [isOpen]);

  const toggleProduct = () => {
    setIsOpenProducts(!isOpenProducts);
  };

  const toggleOpenProductMid = () => {
    setisOpenProductsMid(true);
  };

  const toggleCloseProductMid = () => {
    setisOpenProductsMid(false);
  };

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav className="w-full flex fixed top-0 z-50 h-16 bg-black border-b border-white border-opacity-20 ">
      <div className="flex items-center justify-between w-full pl-4 md:px-20 ">
        {/* Logo */}
        <a href="/" className="w-60 h-16 relative">
          <div className="w-full h-full flex items-center justify-center">
            <Image
              width={2928}
              height={179}
              src="/icons/logo-juegos-inflables.png"
              alt="Logo"
              className="w-52 md:w-64"
            />
          </div>
        </a>
        {/* Botón de Menú para celular */}
        <button
          className="md:hidden text-white focus:outline-none pr-5"
          onClick={toggleMenu}
        >
          <svg
            className={`w-7 h-7 transition-all duration-700 
              ${isOpen ? "svg-open" : "svg-closed"} `}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>

        {/* Menú Principal*/}
        <ul
          onClick={(e) => {
            // celu: al tocar cualquier enlace del menú (también los que bajan a una sección), el menú se cierra
            if (e.target.closest("a")) { setIsOpen(false); setCatalogoAbierto(false); setSeccionAbierta(null); }
          }}
          className={`${
            isOpen ? "show" : ""
          } navbar-menu-animacion absolute top-16 right-0 w-full h-[calc(100svh-4rem)] content-start pt-6 pb-10 overflow-y-auto overscroll-contain md:overflow-visible md:h-auto md:p-0 grid-cols-1 grid text-white bg-black/[0.97] backdrop-blur md:backdrop-blur-none text-xl md:text-base md:flex md:space-x-8 md:static md:w-auto md:bg-transparent md:text-white text-center md:text-left md:border-none `}
        >
          <li className="py-3 md:py-0 border-b border-white/10 md:border-0 mx-6 md:mx-0">
            <a
              href="/"
              className="animated-link block px-4"
              style={{ letterSpacing: "0.1em" }}
            >
              Inicio
            </a>
          </li>
          <li className="py-3 md:py-0 group border-b border-white/10 md:border-0 mx-6 md:mx-0">
            <div className="flex items-center justify-center md:block">
              <a
                href="/catalogo"
                className="animated-link block px-4"
                style={{ letterSpacing: "0.1em" }}
              >
                Catálogo
              </a>
              {/* celu: flechita que despliega secciones y productos */}
              <button
                type="button"
                onClick={() => setCatalogoAbierto(!catalogoAbierto)}
                aria-expanded={catalogoAbierto}
                aria-label="Ver secciones del catálogo"
                className="md:hidden w-9 h-9 -my-2 flex items-center justify-center rounded-full bg-rojoprincipal text-white"
              >
                <svg className={`w-4 h-4 transition-transform duration-300 ${catalogoAbierto ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" /></svg>
              </button>
            </div>
            <div className={`md:hidden grid transition-[grid-template-rows] duration-500 ${catalogoAbierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <div className="mt-3 text-left bg-white/5 border-l-4 border-rojoprincipal rounded-sm px-3 py-2">
                  {CATEGORIAS.map((c) => (
                    <div key={c.id} className="py-1 border-b border-white/10 last-of-type:border-0">
                      {/* cada sección también se despliega, para que no quede tan cargado */}
                      <button
                        type="button"
                        onClick={() => setSeccionAbierta(seccionAbierta === c.id ? null : c.id)}
                        aria-expanded={seccionAbierta === c.id}
                        className="w-full flex items-center justify-between uppercase font-bold tracking-wider text-base text-white py-2"
                      >
                        {c.titulo.join(" ").trim()}
                        <span className="flex items-center gap-2 text-xs text-slate-400 normal-case tracking-normal font-normal">
                          {c.productos.length}
                          <svg className={`w-4 h-4 text-rojoprincipal transition-transform duration-300 ${seccionAbierta === c.id ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" /></svg>
                        </span>
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-500 ${seccionAbierta === c.id ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <ul className="overflow-hidden">
                          <li>
                            <a href={`/catalogo#${c.id}`} className="block text-sm font-bold uppercase tracking-wider text-rojoprincipal py-2">
                              Ver todos →
                            </a>
                          </li>
                          {c.productos.map((p) => (
                            <li key={p.id}>
                              <a href={`/catalogo/${p.id}`} className="block text-base leading-snug text-slate-200 py-2 pl-3 border-t border-white/10">
                                {p.nombre}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                  <a href="/catalogo/toro-reloj" className="block my-2 text-center text-sm font-bold uppercase tracking-wider bg-rojoprincipal text-white rounded-sm py-2">
                    Promo 2 en 1 →
                  </a>
                </div>
              </div>
            </div>
            {/* al pasar el mouse (solo compu): secciones y todos los productos */}
            <div className="menu-catalogo hidden md:block absolute right-6 lg:right-20 top-full pt-3 opacity-0 invisible -translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-300">
              <div className="w-[min(880px,calc(100vw-3rem))] max-h-[calc(100vh-6rem)] overflow-y-auto bg-black/95 backdrop-blur border border-white/15 border-t-2 border-t-rojoprincipal rounded-b-md shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-6 grid grid-cols-[auto_1fr] gap-10 font-roboto normal-case tracking-normal">
                {CATEGORIAS.map((c) => (
                  <div key={c.id}>
                    <a href={`/catalogo#${c.id}`} className="flex items-center gap-2 uppercase font-alfaSlabOne tracking-wide text-white hover:text-rojoprincipal transition-colors">
                      <span className="w-2 h-2 rounded-full bg-rojoprincipal"></span>
                      {c.titulo.join(" ").trim()}
                    </a>
                    <ul className={`mt-3 gap-x-8 ${c.productos.length > 8 ? "columns-2" : ""}`}>
                      {c.productos.map((p) => (
                        <li key={p.id} className="break-inside-avoid">
                          <a href={`/catalogo/${p.id}`} className="block text-sm text-slate-300 hover:text-white hover:translate-x-1 transition-all py-1 whitespace-nowrap">
                            {p.nombre}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <a href="/catalogo/toro-reloj" className="col-span-2 flex items-center justify-between gap-4 bg-rojoprincipal/15 border border-rojoprincipal/50 rounded-sm px-4 py-2 text-sm text-white hover:bg-rojoprincipal/30 transition-colors">
                  <span><b className="uppercase tracking-wider text-rojoprincipal">Promo 2 en 1</b> · Toro mecánico + Reloj derribador</span>
                  <span>Ver →</span>
                </a>
              </div>
            </div>
          </li>
          {/* <li
            className="py-2 md:py-0 animated-link px-4 justify-center flex"
            onMouseEnter={() => toggleOpenProductMid()}
            onMouseLeave={() => toggleCloseProductMid()}
            style={{ letterSpacing: "0.1em" }}
          >
            <button onClick={toggleProduct}>
              {screenSize.width >= 758 ? (
                <a href="/productos">Productos</a>
              ) : (
                "productos"
              )}
            </button>
            <ul
              className={`${
                isOpenProductsMid && screenSize.width >= 758
                  ? "showProducts"
                  : ""
              } navbar-menu-Products-animacion rounded-sm top-5 grid-cols-1 grid text-black md:justify-center md:items-center md:bg-gradient-to-t from-white via-white to-transparent`}
            >
              <li className="py-1 mt-10">
                <a
                  href="/"
                  className="block px-4"
                  style={{ letterSpacing: "0.1em" }}
                >
                  Producto
                </a>
              </li>
              <li className="py-1 ">
                <a
                  href="/"
                  className="block px-4"
                  style={{ letterSpacing: "0.1em" }}
                >
                  Producto
                </a>
              </li>
              <li className="py-1">
                <a
                  href="/"
                  className="block px-4"
                  style={{ letterSpacing: "0.1em" }}
                >
                  Producto
                </a>
              </li>
              <li className="py-1">
                <a
                  href="/"
                  className="block px-4"
                  style={{ letterSpacing: "0.1em" }}
                >
                  Producto
                </a>
              </li>
            </ul>
          </li> */}
          <li className="py-3 md:py-0 border-b border-white/10 md:border-0 mx-6 md:mx-0">
            <a
              href="#nosotros"
              className="animated-link block px-4"
              style={{ letterSpacing: "0.1em" }}
            >
              Nosotros
            </a>
          </li>
          <li className="py-3 md:py-0 border-b border-white/10 md:border-0 mx-6 md:mx-0">
            <a
              href="https://wa.me/542615782398?text=Hola,%20me%20contacto%20desde%20la%20página%20web"
              className="animated-link block px-4"
              style={{ letterSpacing: "0.1em" }}
            >
              Contactanos
            </a>
          </li>
        </ul>
        {/* Menú de productos*/}
        <div
          className={`${
            isOpenProducts && isOpen && screenSize.width <= 758
              ? "showProducts"
              : ""
          } conectorMenu md:hidden w-[5%] items-center justify-center h-[3px] absolute bg-black top-[122px] right-0 left-[50%] z-50 `}
        ></div>
        <ul
          className={`${
            isOpenProducts && isOpen && screenSize.width <= 758
              ? "showProducts"
              : ""
          } navbar-menu-Products-animacion rounded-sm border-slate-300 top-28 w-[48%] grid-cols-1 grid text-black bg-white`}
        >
          <li className="py-1">
            <a
              href="/"
              className="block px-4 text-center"
              style={{ letterSpacing: "0.1em" }}
            >
              Producto
            </a>
          </li>
          <li className="py-1 ">
            <a
              className="block px-4 text-center"
              style={{ letterSpacing: "0.1em" }}
            >
              Producto
            </a>
          </li>
          <li className="py-1">
            <a
              href="/nosotros"
              className="block px-4 text-center"
              style={{ letterSpacing: "0.1em" }}
            >
              Producto
            </a>
          </li>
          <li className="py-1">
            <a
              href="/contactanos"
              className="block px-4 text-center"
              style={{ letterSpacing: "0.1em" }}
            >
              Producto
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
