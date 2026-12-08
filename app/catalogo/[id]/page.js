import { notFound } from "next/navigation";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import WhatsAppButton from "../../components/whatsappButton/BotonGeneralWhatsapp";
import FichaProducto from "../../components/Catalogo/FichaProducto";
import PromoFondo from "../../components/Catalogo/PromoFondo";
import BotonVolver from "../../components/Catalogo/BotonVolver";
import TarjetaProducto from "../../components/Catalogo/TarjetaProducto";
import { PRODUCTOS_TODOS, buscarProducto } from "../../components/Catalogo/catalogo";
import "../../components/Catalogo/catalogo.css";

export function generateStaticParams() {
  return PRODUCTOS_TODOS.map((p) => ({ id: p.id }));
}

// ?color=2 elige la combinación (así llega desde el botón de WhatsApp)
function colorElegido(p, sp) {
  const n = parseInt(sp?.color, 10) - 1;
  return n >= 0 && n < p.variantes.length ? n : 0;
}

export async function generateMetadata({ params, searchParams }) {
  const { id } = await params;
  const p = buscarProducto(id);
  if (!p) return { title: "Producto | Juegos Inflables" };
  const n = colorElegido(p, await searchParams);
  const v = p.variantes[n];
  // imagen armada para compartir: foto de ese color + nombre + colores (catalogo_agustin/compartir.py)
  const foto = `/catalogo/compartir/${p.id}-${n + 1}.jpg`;
  const titulo = `${p.nombre} — ${v.nombre}`;
  return {
    title: `${p.nombre} | Catálogo Juegos Inflables`,
    description: p.descripcion,
    // vista previa del link en WhatsApp: foto, nombre y color que eligió el cliente
    twitter: { card: "summary_large_image", title: titulo, images: [foto] },
    openGraph: { title: titulo, description: p.descripcion, images: [{ url: foto, width: 1200, height: 630, alt: titulo }], type: "website", siteName: "Juegos Inflables" },
  };
}

export default async function PaginaProducto({ params, searchParams }) {
  const { id } = await params;
  const producto = buscarProducto(id);
  if (!producto) notFound();

  const otros = PRODUCTOS_TODOS.filter((p) => p.categoria === producto.categoria && p.id !== producto.id).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* en el celu no va el botón flotante: el de "Consultar por WhatsApp" queda fijo abajo */}
      <div className="hidden md:block">
        <WhatsAppButton />
      </div>
      <Navbar />

      {/* la página de la promo lleva el mismo fondo animado y estética del banner */}
      <div className={producto.id === "toro-reloj" ? "promo relative bg-black text-white [overflow:clip]" : ""}>
        {producto.id === "toro-reloj" && <PromoFondo />}
      <main id="pagina-producto" className="cat-entra-producto relative pt-20 md:pt-24 pb-0 md:pb-16 px-6 md:px-10 max-w-7xl mx-auto w-full">
        <BotonVolver href={`/catalogo#${producto.categoria}`} oscuro={producto.id === "toro-reloj"} />
        <FichaProducto key={colorElegido(producto, await searchParams)} producto={producto} inicial={colorElegido(producto, await searchParams)} promo={producto.id === "toro-reloj"} />
      </main>
      </div>

      {otros.length > 0 && (
        <section className="bg-slate-50 py-16 px-6 md:px-10">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-alfaSlabOne mb-2">También te puede interesar</h2>
            <span className="block h-[3px] bg-rojosecundario w-[100px] mb-10"></span>
            <div className="flex flex-wrap gap-8">
              {otros.map((p) => (
                <div key={p.id} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] flex">
                  <TarjetaProducto producto={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
