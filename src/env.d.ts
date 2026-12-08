/** Definidos no vite.config.ts no momento do build. */
declare const __BUILD_MONTH__: string
declare const __BUILD_YEAR__: string

/** Script do Umami (index.html). Ausente fora de produção ou com bloqueador de anúncios. */
interface Window {
  umami?: { track: (event: string, data?: Record<string, string>) => void }
}
