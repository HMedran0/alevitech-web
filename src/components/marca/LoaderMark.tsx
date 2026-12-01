/** Isotipo animado de ALEVITECH: las patas se dibujan, se rellenan y el barrido cian cruza la A. */
export function LoaderMark({ size = 132 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <linearGradient id="ldL" x1="0" y1="1" x2="0.5" y2="0">
          <stop offset="0" stopColor="#1D4ED8" />
          <stop offset="1" stopColor="#67E8F9" />
        </linearGradient>
        <linearGradient id="ldC" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#FDBA74" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id="ldS" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#0891B2" />
          <stop offset="0.55" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#A5F3FC" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="80" r="74" fill="none" stroke="#1E2A44" strokeWidth="2" />
      <g className="ldr-orbit">
        <circle
          cx="80"
          cy="80"
          r="74"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="70 395"
        />
        <circle cx="154" cy="80" r="4.5" fill="#FDBA74" />
      </g>
      {/* Isotipo v2: patas de la A, pata de cobre y barrido cian (scripts/generar-marca.py) */}
      <g transform="translate(27.7 31.6) scale(0.78)">
        <polygon
          className="ldr-leg"
          points="64,4 91.5,58 77.7,74 64,47"
          fill="url(#ldL)"
          stroke="#3B82F6"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon
          className="ldr-leg"
          points="6,118 64,4 64,47 28,118"
          fill="url(#ldL)"
          stroke="#67E8F9"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon
          className="ldr-leg"
          points="98.6,72 122,118 100,118 83.8,86"
          fill="url(#ldC)"
          stroke="#FB923C"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          className="ldr-bar"
          d="M 2 116 C 28 94 58 84 80 62 L 108 28 L 132 0 L 128 26 L 104 62 C 86 86 54 102 2 116 Z"
          fill="url(#ldS)"
        />
      </g>
    </svg>
  );
}

const TEXTO = {
  es: { cargando: "CARGANDO", lento: "Tu conexión parece lenta. Estamos preparando todo para ti." },
  en: {
    cargando: "LOADING",
    lento: "Your connection seems slow. We're getting everything ready for you.",
  },
};

/**
 * Contenido del estado "Cargando…" (marca + texto + barra indeterminada).
 * `data-en` permite al preloader cambiar el texto a inglés en /en sin JavaScript de React.
 */
export function LoaderContent({ lang = "es", mensaje }: { lang?: "es" | "en"; mensaje?: string }) {
  const T = TEXTO[lang];
  return (
    <>
      <LoaderMark />
      <div className="flex flex-col items-center gap-3.5">
        <span className="font-display text-texto text-lg font-semibold tracking-[0.24em]">
          <span data-en={TEXTO.en.cargando}>{T.cargando}</span>
          <span className="ldr-dot">.</span>
          <span className="ldr-dot">.</span>
          <span className="ldr-dot">.</span>
        </span>
        <span className="bg-linea-suave block h-1 w-44 overflow-hidden rounded">
          <span className="animate-ldr-prog bg-cian block h-full w-2/5 rounded" />
        </span>
        <span
          data-en={mensaje ? undefined : TEXTO.en.lento}
          className="text-tenue max-w-64 text-center text-[13px] leading-normal"
        >
          {mensaje ?? T.lento}
        </span>
      </div>
    </>
  );
}
