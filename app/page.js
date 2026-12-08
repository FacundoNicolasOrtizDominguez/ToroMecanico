import Header from "./components/header/Header";
import DescubrirSection from "./components/Section_1/DescubrirSection";
import Footer from "./components/footer/Footer";
import ControlDeMando from "./components/ControlDeMandoSection/ControlDeMando";
import Nosotros from "./components/NosotrosSection/Nosotros";
import WhatsAppButton from "./components/whatsappButton/BotonGeneralWhatsapp";
import PromoBanner from "./components/Catalogo/PromoBanner";
import BannerCatalogo from "./components/Catalogo/BannerCatalogo";
import PromoFondo from "./components/Catalogo/PromoFondo";
import "./components/Catalogo/catalogo.css";
export default function Home() {
  return (
    <div className="flex flex-col">
      <WhatsAppButton/>
      <Header />
      {/* un solo fondo animado detrás de los dos banners, así no se corta entre uno y otro */}
      <div className="promo relative bg-black [overflow:clip]">
        <PromoFondo largo />
        <PromoBanner enInicio sinFondo />
        <BannerCatalogo sinFondo />
      </div>
      <DescubrirSection/>
      <ControlDeMando/>
      <Nosotros/>
      <Footer/>
    </div>
  );
}
