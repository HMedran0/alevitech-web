# Tareas — 011 Hero 3D en video

Rama: `feat/011-hero-3d`

- [x] **T1** Revisión del render de `logo3D-giratorio`: primer cuadro vs hero en línea, bucle, bordes (R1.2, R1.6)
- [x] **T2** Codificación H.264 desde `render/frames` (BT.709, CRF 26/27, faststart): `hero-1200.mp4` 426 KB (SSIM 0.9936), `hero-800.mp4` 230 KB (SSIM 0.9912); pósters WebP 33/19 KB
- [x] **T3** `HeroVideo.tsx`: póster como LCP, video diferido tras `load` + inactividad, variante por ancho, pausa fuera de pantalla (R1.1, R1.3–R1.5)
- [x] **T4** Caché de `/videos/*` en `src/config/seguridad.ts`
- [x] **T5** Verificación en navegador (wrangler dev + Playwright), evidencia abajo

## Evidencia (2026-12-02, Chromium vía Playwright contra `wrangler dev`)
```
movil      | poster-800.webp | mp4 hero-800.mp4 | reproduciendo, visible | pausado fuera: sí | reanuda: sí | errores: no
escritorio | poster-800.webp | mp4 hero-800.mp4 | reproduciendo, visible | pausado fuera: sí | reanuda: sí | errores: no
reduced    | poster-800.webp | mp4 —            | solo póster                                        | errores: no
bucle: currentTime 4.89 s tras 11 s, sin pausa
```
Escritorio a 1440 px y DPR 1 recibe 800 porque el hero mide ~600 px; con DPR 2 recibe 1200.
Dos defectos encontrados en la verificación y corregidos: `ref` faltante en `<video>` y `requestIdleCallback` invocado fuera de `window` ("Illegal invocation").
