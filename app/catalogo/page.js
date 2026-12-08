import Image from "next/image";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import WhatsAppButton from "../components/whatsappButton/BotonGeneralWhatsapp";
import PromoBanner from "../components/Catalogo/PromoBanner";
import PromoFranja from "../components/Catalogo/PromoFranja";
import EntradaCatalogo from "../components/Catalogo/EntradaCatalogo";
import TarjetaProducto from "../components/Catalogo/TarjetaProducto";
import { CATEGORIAS, VERSION_FOTOS } from "../components/Catalogo/catalogo";
import "../components/Catalogo/catalogo.css";

export const metadata = {
  title: "Catálogo | Juegos Inflables",
  description: "Juegos mecánicos e inflables fabricados en Mendoza. Consultá por WhatsApp.",
};

// ?desde=inicio: viene de la página principal: en vez del banner grande, una franja compacta de la promo
export default async function Catalogo({ searchParams }) {
  const desdeInicio = (await searchParams)?.desde === "inicio";
  return (
    <div className="flex flex-col">
      <WhatsAppButton />
      <Navbar />
      <EntradaCatalogo />
      <div id="contenido-catalogo">
      {desdeInicio ? <PromoFranja /> : <PromoBanner />}

      {/* Menú de categorías: dos tarjetas grandes con foto */}
      <nav id="categorias" aria-label="Categorías" className={`font-roboto scroll-mt-16 pt-12 pb-12 bg-white`}>
        {/* mismo ancho y márgenes que la grilla de productos de abajo */}
        <div className="max-w-7xl mx-auto px-5 md:px-12 grid sm:grid-cols-2 gap-8">
          {CATEGORIAS.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="cat-menu cat-revelar group relative block h-44 md:h-56 rounded-lg overflow-hidden bg-black text-white"
            >
              <Image
                src={`${cat.productos[0].fotos[0].replace("/catalogo/", "/catalogo/tarjeta/")}?v=${VERSION_FOTOS}`}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                alt=""
                className="object-cover opacity-60 transition duration-700 group-hover:scale-110 group-hover:opacity-80"
              />
              <span className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></span>
              <span className="cat-menu-borde absolute inset-0 rounded-lg"></span>
              <span className="relative h-full flex flex-col justify-center px-6 md:px-8">
                <span className="font-alfaSlabOne uppercase text-3xl md:text-4xl tracking-wide mt-1 leading-tight">
                  {cat.titulo.join(" ").trim()}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-widest font-bold">
                  Ver todos
                  <span className="cat-menu-flecha inline-flex w-8 h-8 items-center justify-center rounded-full bg-rojoprincipal">→</span>
                </span>
              </span>
            </a>
          ))}
        </div>
      </nav>

      {CATEGORIAS.map((cat) => (
        <section key={cat.id} id={cat.id} className="scroll-mt-20 pb-14 font-roboto">
          <div className="cat-revelar text-center px-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-wide">
              {cat.titulo[0]} <span className="text-rojoprincipal">{cat.titulo[1]}</span>
            </h2>
            <p className="font-light text-slate-600 mt-2">{cat.bajada}</p>
          </div>
          <div className="max-w-7xl mx-auto px-5 md:px-12 flex flex-wrap justify-center gap-8">
            {cat.productos.map((p) => (
              <div key={p.nombre} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] flex">
                <TarjetaProducto producto={p} />
              </div>
            ))}
          </div>
        </section>
      ))}

      </div>

      <Footer />
    </div>
  );
}
