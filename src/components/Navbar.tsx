// Navbar.tsx
// Este componente não recebe props — ele é estático.
// Props são dados que um componente pai passa para um filho.
// Aqui não precisamos disso pois o conteúdo não muda.

import { profile } from '../data/resume'

export function Navbar() {
  // Função que faz scroll suave até uma seção pelo ID do elemento
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    // As classes do Tailwind substituem o CSS manual.
    // "sticky top-0 z-50" = fica grudado no topo ao rolar
    // "bg-[#f8f8f6]/90 backdrop-blur-sm" = fundo levemente transparente com blur
    <nav className="sticky top-0 z-50 bg-[#f8f8f6]/90 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo — usa o primeiro nome do profile dinamicamente */}
        <span className="font-mono text-sm font-medium text-neutral-800">
          {profile.name.split(' ')[0].toLowerCase()}
          <span className="text-blue-600">.</span>dev
        </span>

        {/* Links de navegação — navegam por âncoras na página */}
        <div className="hidden md:flex items-center gap-6">
          {['experiência', 'projetos'/*, 'blog'*/].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>

        {/* CTA de download do PDF */}
        <a
          href="/curriculo.pdf"
          download
          className="text-xs px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
        >
          ↓ currículo PDF
        </a>

      </div>
    </nav>
  )
}