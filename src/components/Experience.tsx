// Experience.tsx
// Timeline vertical de experiência + educação lado a lado.

import { experience, education } from '../data/resume'

export function Experience() {
  return (
    // O "id" é o que permite o scroll suave da navbar
    <section id="Experiência" className="max-w-5xl mx-auto px-6 py-16">

      <h2 className="text-lg font-medium text-neutral-50 uppercase tracking-widest mb-10">
        trajetória
      </h2>

      {/* Grid de duas colunas em telas médias e maiores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Coluna esquerda — experiência profissional */}
        <div>
          <h3 className="font-bold text-neutral-100 mb-6">Experiência Profissional</h3>

          {/* Timeline vertical */}
          <div className="relative">
            {/* Linha vertical decorativa */}
            <div className="absolute left-0 top-2 bottom-2 w-px bg-neutral-200" />

            <div className="flex flex-col gap-8">
              {experience.map((job) => (
                <div key={job.id} className="pl-6 relative">

                  {/* Bolinha na linha da timeline */}
                  <div className={`absolute left-[-4px] top-1.5 w-2 h-2 rounded-full border-2 ${
                    job.current
                      ? 'bg-blue-600 border-blue-600'  // atual = azul sólido
                      : 'bg-white border-neutral-300'   // passado = anel vazio
                  }`} />

                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-neutral-200">{job.company}</span>
                    <span className="text-sm text-blue-600">{job.role}</span>
                    <span className="text-xs text-neutral-300">{job.period}</span>
                    <p className="text-sm text-neutral-300 leading-relaxed mt-1">{job.description}</p>

                    {/* Tags de tecnologia usadas */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {job.techs.map((tech) => (
                        <span key={tech} className="text-sm px-2 py-0.5 bg-neutral-100 text-neutral-600 rounded hover:bg-neutral-200 hover:cursor-pointer">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coluna direita — educação */}
        <div>
          <h3 className="font-bold text-neutral-100 mb-6">Formação Acadêmica</h3>

          <div className="relative">
            <div className="absolute left-0 top-2 bottom-2 w-px bg-neutral-200" />

            <div className="flex flex-col gap-8">
              {education.map((edu) => (
                <div key={edu.id} className="pl-6 relative">
                  <div className={`absolute left-[-4px] top-1.5 w-2 h-2 rounded-full border-2 ${
                    edu.current
                      ? 'bg-blue-600 border-blue-600'
                      : 'bg-white border-neutral-300'
                  }`} />

                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-neutral-200">{edu.institution}</span>
                    <span className="text-sm text-blue-600">{edu.degree}</span>
                    <span className="text-xs text-neutral-300">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}