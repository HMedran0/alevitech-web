import { LoaderContent } from "./LoaderMark";

/**
 * Preloader de la primera carga. Va en el HTML del servidor, oculto por defecto (#alv-preloader en
 * globals.css). El script inline lo muestra solo si la página tarda más de 350 ms en cargar, o de
 * inmediato en 2G / ahorro de datos, y lo oculta en el evento `load` (o a los 15 s como máximo).
 * Las navegaciones internas usan src/app/loading.tsx.
 */
export const SCRIPT = `(function(){var c=navigator.connection||{},slow=c.saveData||/(^|-)2g$/.test(c.effectiveType||''),done=document.readyState==='complete';function el(){return document.getElementById('alv-preloader')}var pa=location.pathname;if(pa==='/en'||pa.indexOf('/en/')===0){var p=document.getElementById('alv-preloader');if(p){p.setAttribute('aria-label','Loading');p.querySelectorAll('[data-en]').forEach(function(e){e.textContent=e.getAttribute('data-en')})}}var t=done?0:setTimeout(function(){if(!done&&el())el().classList.add('on')},slow?0:350);function hide(){done=true;clearTimeout(t);var l=el();if(!l)return;l.classList.add('out');setTimeout(function(){l.classList.remove('on','out')},400)}if(!done){window.addEventListener('load',hide);setTimeout(hide,15000)}})();`;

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
