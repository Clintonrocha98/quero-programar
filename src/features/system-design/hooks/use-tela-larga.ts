import { useSyncExternalStore } from 'react'

const TELA_LARGA = '(min-width: 1024px)'

function assinar(avisar: () => void) {
  const consulta = window.matchMedia(TELA_LARGA)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}

/** Acompanha o breakpoint `lg` do Tailwind. */
export function useTelaLarga() {
  return useSyncExternalStore(assinar, () => window.matchMedia(TELA_LARGA).matches)
}
