/* Fondo animado de la promo (luces rojas, franjas, grilla y chispas). Lo usan el banner y la página de la promo. */
const CHISPAS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53) % 100}%`,
  delay: `${(i * 0.7) % 6}s`,
  dur: `${6 + ((i * 3) % 6)}s`,
  tam: 2 + (i % 3) * 2,
}));

/* largo: fondo continuo detrás de varias secciones (más luces y chispas repartidas en todo el alto). */
export default function PromoFondo({ largo = false }) {
  return (
    <div className="promo-fondo absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <span className="promo-luz promo-luz-1"></span>
      <span className="promo-luz promo-luz-2"></span>
      <span className="promo-luz promo-luz-3"></span>
      {largo && (
        <>
          <span className="promo-luz promo-luz-1" style={{ top: "45%", left: "55%" }}></span>
          <span className="promo-luz promo-luz-2" style={{ bottom: "-5%", right: "auto", left: "-10%" }}></span>
        </>
      )}
      <span className="promo-franjas"></span>
      <span className="promo-grilla"></span>
      {(largo ? [...CHISPAS, ...CHISPAS] : CHISPAS).map((c, i) => (
        <span
          key={i}
          className="promo-chispa"
          style={{
            left: c.left, width: c.tam, height: c.tam, animationDelay: c.delay, animationDuration: c.dur,
            ...(largo && i >= CHISPAS.length ? { bottom: "50%" } : {}),
          }}
        ></span>
      ))}
    </div>
  );
}
