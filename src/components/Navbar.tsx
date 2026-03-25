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
    // "bg-[#1a1a1a]/90 backdrop-blur-sm" = fundo levemente transparente com blur
    <nav className="sticky top-0 z-50 bg-neutral-800/90 backdrop-blur-sm border-b border-blue-600">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo — usa o primeiro nome do profile dinamicamente */}
        <span className="font-mono text-sm font-medium text-neutral-200">
          {profile.name.split(' ')[0].concat(profile.name.split(' ')[1]).toLowerCase()}
          <span className="text-blue-600">.</span>dev
        </span>

        {/* Links de navegação — navegam por âncoras na página */}
        <div className="hidden md:flex items-center gap-6">
          {['Experiência', 'Projetos'/*, 'blog'*/].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="text-sm text-neutral-50 hover:text-neutral-400 transition-colors cursor-pointer"
            >
              {item}
            </button>
          ))}
        </div>

        {/* CTA de download do PDF */}
        {/*<a
          href="/curriculo.pdf"
          download
          className="text-xs px-4 py-2 bg-blue-600 border border-blue-600 text-neutral-50 rounded-lg hover:bg-blue-800 hover:border-blue-800 hover:text-neutral-300 transition-colors"
        >
          Baixar Currículo
        </a>*/}

      </div>
    </nav>
  )
}