import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles/global.css'
import { App } from './App'
import { getPageMeta } from './seo'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Só hidrata quando o HTML veio pré-renderizado para esta mesma rota.
// Em dev (root vazio) ou numa rota desconhecida servida pelo fallback do nginx, renderiza do zero.
const prerendered = container.firstElementChild !== null && getPageMeta(window.location.pathname) !== null
if (prerendered) hydrateRoot(container, app)
else {
  const meta = getPageMeta(window.location.pathname)
  if (meta) document.title = meta.title
  createRoot(container).render(app)
}
