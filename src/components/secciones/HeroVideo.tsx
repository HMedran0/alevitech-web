"use client";

import { useEffect, useRef } from "react";

/**
 * Hero 3D del inicio (spec 011): el isotipo girando en bucle, renderizado en Blender
 * (proyecto logo3D-giratorio). El póster WebP es el LCP (19–33 KB) y se pinta de inmediato; el video
 * MP4 H.264 (230 KB en móvil, 426 KB en escritorio) se pide solo después del evento `load`, con el
 * navegador desocupado, y nunca con movimiento reducido, ahorro de datos o 2G. Se pausa fuera de
 * pantalla. Los bordes del video son #060A13, el fondo del sitio, así que no necesita canal alfa.
 */
const BASE = "/videos/hero";

function puedeAnimar(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const c = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  if (c?.saveData) return false;
  if (c?.effectiveType && /(^|-)2g$/.test(c.effectiveType)) return false;
  return true;
}

export function HeroVideo({ alt }: { alt: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    const c = caja.current;
    if (!v || !c || !puedeAnimar()) return;

    let observador: IntersectionObserver | undefined;
    let cancelado = false;

    const iniciar = () => {
      if (cancelado) return;
      const ancho = c.clientWidth * (window.devicePixelRatio || 1);
      v.src = `${BASE}/hero-${ancho <= 900 ? 800 : 1200}.mp4`;
      v.addEventListener("playing", () => v.classList.add("visible"), { once: true });
      observador = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) void v.play().catch(() => {});
        else v.pause();
      });
      observador.observe(c);
    };

    // Se llama como método de window: suelta, requestIdleCallback lanza "Illegal invocation".
    const programar = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(iniciar, { timeout: 2000 });
      else setTimeout(iniciar, 300);
    };

    if (document.readyState === "complete") programar();
    else window.addEventListener("load", programar, { once: true });

    return () => {
      cancelado = true;
      window.removeEventListener("load", programar);
      observador?.disconnect();
      v.pause();
    };
  }, []);

  return (
    <div ref={caja} className="hero-media">
      {/* eslint-disable-next-line @next/next/no-img-element -- póster precodificado; no pasa por next/image */}
      <img
        src={`${BASE}/poster-1200.webp`}
        srcSet={`${BASE}/poster-800.webp 800w, ${BASE}/poster-1200.webp 1200w`}
        sizes="(min-width: 1240px) 600px, (min-width: 960px) 50vw, 100vw"
        width={1200}
        height={900}
        alt={alt}
        fetchPriority="high"
        decoding="async"
      />
      <video ref={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
    </div>
  );
}
