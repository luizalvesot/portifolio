// Hero.tsx
// Seção principal — primeira coisa que o visitante vê.

import { profile } from '../data/resume'

export function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">

      {/* Avatar — placeholder enquanto não tem foto */}
      <div className="flex-shrink-0">
        <div className="w-32 h-32 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-content-center flex items-center justify-center">
          {/* Troque isso por uma <img> quando tiver a foto:
              <img src="/foto.jpg" alt="Luiz Otavio" className="w-32 h-32 rounded-2xl object-cover" />
          <span className="text-2xl font-medium text-blue-600">LA</span>*/}
          <img src="/src/assets/perfil.png" alt="Luiz Otavio" className="w-32 h-32 rounded-2xl object-cover" />
        </div>
      </div>

      {/* Texto principal */}
      <div className="flex flex-col gap-4">
        {/* Tag de localização/cargo */}
        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full w-fit">
          {profile.title} · {profile.location}
        </span>

        {/* Nome grande — h1 para SEO */}
        <h1 className="text-4xl font-medium text-neutral-900 leading-tight">
          {profile.name}
        </h1>

        {/* Bio */}
        <p className="text-neutral-500 leading-relaxed max-w-lg">
          {profile.bio}
        </p>

        {/* Botões de ação */}
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-5 py-2.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            ver projetos
          </button>
          <a
            href={`mailto:${profile.email}`}
            className="px-5 py-2.5 border border-neutral-300 text-neutral-600 text-sm rounded-lg hover:border-neutral-400 transition-colors"
          >
            entre em contato
          </a>
        </div>
      </div>

    </section>
  )
}