import { LoaderContent } from "./LoaderMark";

/**
 * Preloader de la primera carga. Va en el HTML del servidor, oculto por defecto (#alv-preloader en
 * globals.css). El script inline lo muestra solo si el documento no está listo (DOMContentLoaded) a
 * los 2,5 s, y lo oculta en cuanto lo está (o a los 15 s como máximo). No espera a las imágenes:
 * el H1 y los botones se pintan de inmediato (spec 009).
 * Las navegaciones internas usan src/app/loading.tsx.
 */
export const SCRIPT = `(function(){var done=document.readyState!=='loading';function el(){return document.getElementById('alv-preloader')}var pa=location.pathname;if(pa==='/en'||pa.indexOf('/en/')===0){var p=document.getElementById('alv-preloader');if(p){p.setAttribute('aria-label','Loading');p.querySelectorAll('[data-en]').forEach(function(e){e.textContent=e.getAttribute('data-en')})}}var t=done?0:setTimeout(function(){if(!done&&el())el().classList.add('on')},2500);function hide(){done=true;clearTimeout(t);var l=el();if(!l)return;l.classList.add('out');setTimeout(function(){l.classList.remove('on','out')},400)}if(!done){document.addEventListener('DOMContentLoaded',hide);setTimeout(hide,15000)}})();`;

export function Preloader() {
  return (
    <>
      <div
        id="alv-preloader"
        role="status"
        aria-live="polite"
        aria-label="Cargando"
        className="bg-noche fixed inset-0 z-[100] flex-col items-center justify-center gap-6 p-6"
      >
        <LoaderContent />
      </div>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}
