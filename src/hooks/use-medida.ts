import { useSyncExternalStore } from "react";

/** true mientras la pantalla cumpla la media query (ej. celular) */
export function useMedida(consulta: string) {
  return useSyncExternalStore(
    (avisar) => {
      const m = matchMedia(consulta);
      m.addEventListener("change", avisar);
      return () => m.removeEventListener("change", avisar);
    },
    () => matchMedia(consulta).matches,
  );
}
export const useEsCelular = () => useMedida("(max-width: 767px)");
