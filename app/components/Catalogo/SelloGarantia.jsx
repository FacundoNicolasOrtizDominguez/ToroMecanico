/* Escudo rojo de "Garantía 1 año" con tilde. */
export default function SelloGarantia({ className = "" }) {
  return (
    <div className={`cat-sello-garantia ${className}`} role="img" aria-label="Garantía de 1 año">
      <svg viewBox="0 0 100 118" className="w-full h-full" style={{ filter: "drop-shadow(0 6px 12px rgba(0,0,0,.35))" }}>
        <path d="M50 3 L93 17 V54 C93 83 74 102 50 115 C26 102 7 83 7 54 V17 Z" fill="rgb(213,20,53)" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M50 11 L85 22 V54 C85 78 69 94 50 105 C31 94 15 78 15 54 V22 Z" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" strokeDasharray="3 2.5" />
        <path d="M36 40 l8.5 8.5 l20 -20" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <text x="50" y="72" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="13.5" fill="#fff">1 AÑO</text>
        <text x="50" y="84" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="6.8" letterSpacing="1.1" fill="#fff">GARANTÍA</text>
      </svg>
    </div>
  );
}
