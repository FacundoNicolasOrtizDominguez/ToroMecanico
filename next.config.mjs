const produccion = process.env.NODE_ENV === "production";

// Política de contenido: solo se cargan cosas del propio sitio, de Cloudinary (fotos y videos)
// y del píxel de Meta. Bloquea scripts inyectados desde otros sitios y que otra página meta la web en un marco.
const CSP = [
  "default-src 'self'",
  // Next.js mete scripts propios en la página; 'unsafe-eval' solo en desarrollo
  `script-src 'self' 'unsafe-inline' https://connect.facebook.net${produccion ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com https://www.facebook.com",
  "media-src 'self' https://res.cloudinary.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.facebook.com https://connect.facebook.net" + (produccion ? "" : " ws: wss:"),
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me https://api.whatsapp.com",
  ...(produccion ? ["upgrade-insecure-requests"] : []),
].join("; ");

const ENCABEZADOS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // permite compilar una versión de producción aparte sin pisar la del servidor de desarrollo
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // no anunciar que el sitio está hecho con Next.js
  poweredByHeader: false,
  images: {
    // solo fotos de la cuenta de Cloudinary de la empresa
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com", pathname: "/darvfxd1u/**" }],
  },
  async headers() {
    return [{ source: "/:path*", headers: ENCABEZADOS }];
  },
};

export default nextConfig;
