"use client";

import { useMemo, useSyncExternalStore } from "react";
import { leerOrigen } from "@/lib/origen";

const sinSuscripcion = () => () => {};

/** Lee ?origen y ?tema en el cliente; en el HTML estático (servidor) devuelve vacío. */
export function useOrigen(): { origen?: string; tema?: string } {
  const search = useSyncExternalStore(
    sinSuscripcion,
    () => window.location.search,
    () => "",
  );
  return useMemo(() => leerOrigen(search), [search]);
}
