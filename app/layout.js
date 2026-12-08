import "./globals.css";
import Script from "next/script";
import PausarAnimaciones from "./components/Rendimiento/PausarAnimaciones";

export const metadata = {
  metadataBase: new URL("https://www.juegosinflables.com.ar"),
  title: "Juegos Inflables",
  description: "Fábrica de juegos inflables y mecánicos.",
  openGraph: {
    title: "Juegos Inflables",
    description: "Fábrica de juegos inflables y mecánicos.",
    url: "https://www.juegosinflables.com.ar/",
    siteName: "Juegos inflables",
    images: [{ url: "/catalogo/compartir/toro-reloj-1.jpg", width: 1200, height: 630, alt: "Juegos Inflables" }]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '988611637389747');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=988611637389747&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body>
        <PausarAnimaciones />
        {children}
      </body>
    </html>
  );
}
