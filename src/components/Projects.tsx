// Projects.tsx
// Cards de projetos com status visual.

import { projects } from '../data/resume'
import { useState } from 'react'

// Mapa de estilos por status — centraliza a lógica visual
// Ao invés de if/else espalhado, um objeto lookup é mais limpo
const statusStyle: Record<string, string> = {
  online:    'bg-green-50 text-green-700 border-green-200',
  'em breve': 'bg-amber-50 text-amber-700 border-amber-200',
  wip:       'bg-neutral-100 text-neutral-500 border-neutral-200',
}

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 3 // Número de cards visíveis por vez

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + itemsPerView >= projects.length ? 0 : prevIndex + itemsPerView
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex - itemsPerView < 0 ? Math.max(0, projects.length - itemsPerView) : prevIndex - itemsPerView
    )
  }

  const visibleProjects = projects.slice(currentIndex, currentIndex + itemsPerView)

  return (
    <section id="Projetos" className="border-t border-blue-600 bg-white">
      <div className="max-w-5xl mx-auto px-6 py-16">

        <h2 className="text-lg font-medium text-neutral-700 uppercase tracking-widest mb-10">
          projetos
        </h2>

        {/* Carrossel container */}
        <div className="relative px-12">
          {/* Botões de navegação */}
          <button
            onClick={prevSlide}
            className="absolute -left-6 top-1/2 -translate-y-1/2 z-10 bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white border-0 rounded-full p-1.5 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentIndex === 0}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute -right-6 top-1/2 -translate-y-1/2 z-10 bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white border-0 rounded-full p-1.5 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentIndex + itemsPerView >= projects.length}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards do carrossel */}
          <div className="overflow-hidden">
            <div className="flex gap-4 transition-transform duration-300 ease-in-out">
              {visibleProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex-none w-full sm:w-1/2 lg:w-1/3"
                >
                  <div className="flex flex-col gap-3 p-5 rounded-xl border border-neutral-200 hover:border-neutral-300 shadow-sm hover:shadow-xl transition-colors h-full">
                    {/* Cabeçalho do card */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-neutral-900">{project.title}</h3>
                      {/* Badge de status — usa o mapa acima */}
                      <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${statusStyle[project.status]}`}>
                        {project.status}
                      </span>
                    </div>

                    {/* Descrição */}
                    <p className="text-xs text-neutral-500 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    {/* Tags de tecnologia */}
                    <div className="flex flex-wrap gap-1">
                      {project.techs.map((tech) => (
                        <span key={tech} className="text-xs px-2 py-0.5 bg-neutral-100 text-neutral-500 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links — só aparecem se existirem */}
                    {(project.url || project.github) && (
                      <div className="flex gap-3 pt-1 border-t border-neutral-100">
                        {project.url && (
                          <a href={project.url} target="_blank" rel="noopener noreferrer"
                             className="text-xs text-blue-600 hover:underline">
                            ver projeto ↗
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer"
                             className="text-xs text-neutral-500 hover:underline">
                            github ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicadores */}
          <div className="flex justify-center gap-3 mt-8">
            {Array.from({ length: Math.ceil(projects.length / itemsPerView) }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i * itemsPerView)}
                className={`w-3 h-2 rounded-full transition-all duration-200 hover:scale-110 hover:cursor-pointer ${
                  Math.floor(currentIndex / itemsPerView) === i
                    ? 'bg-blue-600 scale-125'
                    : 'bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}