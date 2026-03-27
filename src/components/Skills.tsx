// Skills.tsx
// Aqui usamos o spread operator (...) para juntar todos os arrays de skills
// em uma lista única antes de renderizar.

import { skills } from '../data/resume'

// Tipo TypeScript — define o "formato" de um objeto skill
// Isso garante que você nunca passe um objeto com campos errados
type Skill = {
  name: string
  highlight: boolean
}

export function Skills() {
  // Object.values() pega todos os valores do objeto skills (cada array)
  // .flat() transforma [ [a,b], [c,d] ] em [a, b, c, d]
  const allSkills: Skill[] = Object.values(skills).flat()

  return (
    <div className="border-y border-blue-600 bg-white py-15">

      {/* Título — h2 para SEO */}
      <h2 className="text-lg font-medium text-neutral-700 uppercase tracking-widest mx-auto max-w-5xl px-6 pb-12">
        habilidades técnicas
      </h2>

      <div className="max-w-5xl mx-auto px-6 flex flex-wrap gap-2">
        {/* .map() é como um forEach, mas retorna JSX para o React renderizar */}
        {allSkills.map((skill) => (
          <span
            key={skill.name} // "key" é obrigatório em listas — ajuda o React a identificar cada item
            className={`text-sm px-3 py-1.5 rounded-full border transition-colors hover:shadow-md hover:cursor-pointer ${
              skill.highlight
                // Tailwind condicional — muda a classe baseado em uma condição
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : 'bg-neutral-50 text-neutral-500 border-neutral-200'
            }`}
          >
            {skill.name}
          </span>
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-8">
        <div className="bg-white border border-neutral-200 rounded-lg shadow-sm p-4">
          <h3 className="text-sm font-medium text-neutral-600 mb-3 flex items-center gap-2">
            Legenda
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3">
              <span className="text-sm px-3 py-1.5 rounded-full border transition-colors hover:shadow-md hover:cursor-pointer bg-blue-50 text-blue-700 border-blue-200"></span>
              <span className="text-sm text-neutral-600">Tecnologias mais utilizadas</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm px-3 py-1.5 rounded-full border transition-colors hover:shadow-md hover:cursor-pointer bg-neutral-50 text-neutral-500 border-neutral-200"></span>
              <span className="text-sm text-neutral-600">Tecnologias secundárias</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}