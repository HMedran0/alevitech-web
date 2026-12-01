/** Worker de activos (ADR-008): reescribe los prefetch de artículos con `$`. Lógica en ruta.ts. */
import { reescribirRuta } from "./ruta";

type Activos = { fetch(req: Request): Promise<Response> };

const worker = {
  async fetch(req: Request, env: { ASSETS: Activos }): Promise<Response> {
    const url = new URL(req.url);
    const ruta = reescribirRuta(url.pathname);
    if (ruta === null) return env.ASSETS.fetch(req);
    url.pathname = ruta;
    return env.ASSETS.fetch(new Request(url.toString(), req));
  },
};

export default worker;
