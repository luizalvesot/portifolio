// Projects.tsx
// Cards de projetos com status visual.

import { projects } from '../data/resume'

// Mapa de estilos por status — centraliza a lógica visual
// Ao invés de if/else espalhado, um objeto lookup é mais limpo
const statusStyle: Record<string, string> = {
  online:    'bg-green-50 text-green-700 border-green-200',
  'em breve': 'bg-amber-50 text-amber-700 border-amber-200',
  wip:       'bg-neutral-100 text-neutral-500 border-neutral-200',
}

export function Projects() {
  return (
    <section id="projetos" className="border-t border-neutral-200 bg-white">
      <div className="max-w-5xl mx-auto px-6 py-16">

        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-widest mb-10">
          projetos
        </h2>

        {/* Grid responsivo — 1 coluna no mobile, 2 no tablet, 3 no desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col gap-3 p-5 rounded-xl border border-neutral-200 hover:border-neutral-300 transition-colors"
            >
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
          ))}
        </div>

      </div>
    </section>
  )
}