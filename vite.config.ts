import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Mês/ano do build no fuso de Brasília (ex.: "dez 2026"), usado no agora.md e no rodapé.
const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const buildDate = new Date(Date.now() - 3 * 60 * 60 * 1000)
const buildMonth = `${MONTHS[buildDate.getUTCMonth()]} ${buildDate.getUTCFullYear()}`

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // registra o Tailwind como plugin do Vite
  ],
  define: {
    __BUILD_MONTH__: JSON.stringify(buildMonth),
    __BUILD_YEAR__: JSON.stringify(String(buildDate.getUTCFullYear())),
  },
})
