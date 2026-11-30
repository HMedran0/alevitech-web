/** Isotipo animado de ALEVITECH: las patas se dibujan, se rellenan y aparece la chispa naranja. */
export function LoaderMark({ size = 132 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <linearGradient id="ldL" x1="0" y1="1" x2="0.6" y2="0">
          <stop offset="0" stopColor="#0891B2" />
          <stop offset="1" stopColor="#67E8F9" />
        </linearGradient>
        <linearGradient id="ldR" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="ldB" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#F97316" />
          <stop offset="1" stopColor="#FDBA74" />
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
      <g transform="translate(16 18)">
        <polygon
          className="ldr-leg"
          points="74,14 118,112 98,112 66,32"
          fill="url(#ldR)"
          stroke="#22D3EE"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon
          className="ldr-leg"
          points="10,112 54,14 74,14 32,112"
          fill="url(#ldL)"
          stroke="#67E8F9"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon className="ldr-bar" points="18,92 112,56 104,70 26,100" fill="url(#ldB)" />
      </g>
    </svg>
  );
}

/** Contenido del estado "Cargando…" (marca + texto + barra indeterminada). */
export function LoaderContent({
  mensaje = "Tu conexión parece lenta. Estamos preparando todo para ti.",
}: {
  mensaje?: string;
}) {
  return (
    <>
      <LoaderMark />
      <div className="flex flex-col items-center gap-3.5">
        <span className="font-display text-texto text-lg font-semibold tracking-[0.24em]">
          CARGANDO<span className="ldr-dot">.</span>
          <span className="ldr-dot">.</span>
          <span className="ldr-dot">.</span>
        </span>
        <span className="bg-linea-suave block h-1 w-44 overflow-hidden rounded">
          <span className="animate-ldr-prog bg-cian block h-full w-2/5 rounded" />
        </span>
        <span className="text-tenue max-w-64 text-center text-[13px] leading-normal">
          {mensaje}
        </span>
      </div>
    </>
  );
}
