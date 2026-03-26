// Hero.tsx
// Seção principal — primeira coisa que o visitante vê.

import { useState } from 'react'
import { profile } from '../data/resume'
import profileImage from '../assets/b61c1897-2426-4fc3-9924-220e8384d340~1.jpg'

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isModalContactOpen, setIsModalContactOpen] = useState(false)
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">

      {/* Overlay para embaçar o fundo quando modais estão abertos */}
      {(isModalOpen || isModalContactOpen) && (
        <div className="fixed inset-0 backdrop-blur-sm z-40"></div>
      )}

      {/* Avatar */}
      <div className="flex-shrink-0">
        <div 
          onClick={() => setIsModalOpen(true)}
          className="w-32 rounded-2xl bg-blue-50 border border-blue-100 overflow-hidden flex items-center justify-center cursor-pointer hover:shadow-lg transition-shadow"
        >
          <img src={profileImage} alt="Luiz Otavio" className="w-full h-full object-contain" />
        </div>
      </div>

      {/* Texto principal */}
      <div className="flex flex-col gap-4">
        {/* Tag de localização/cargo */}
        <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full w-fit">
          {profile.title} · {profile.location}
        </span>

        {/* Modal com imagem ampliada */}
        {isModalOpen && (
          <div 
            onClick={() => setIsModalOpen(false)}
            className="fixed bg-blue-100 bg-opacity-50 flex items-center justify-center rounded-lg p-1 z-50 cursor-pointer"
          >
            <div 
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden"
            >
              <div className="relative">
                <img 
                  src={profileImage} 
                  alt="Luiz Otavio" 
                  className="w-full h-auto"
                />
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 right-4 bg-black bg-opacity-60 hover:bg-blue-600 hover:cursor-pointer text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Nome grande — h1 para SEO */}
        <h1 className="text-4xl font-medium text-neutral-50 leading-tight">
          {profile.name}
        </h1>

        {/* Bio */}
        <p className="text-neutral-300 leading-relaxed max-w-2xl">
          {profile.bio}
        </p>

        {/* Botões de ação */}
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => document.getElementById('Projetos')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-5 py-2.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 hover:cursor-pointer transition-colors"
          >
            Ver projetos
          </button>
          <button
            onClick={() => setIsModalContactOpen(true)}
            className="px-5 py-2.5 border border-neutral-200 text-neutral-200 text-sm rounded-lg hover:border-neutral-400 hover:text-neutral-300 hover:cursor-pointer transition-colors"
          >
            Informações de contato
          </button>
        </div>
      </div>

      {/* Modal com informações de contato */}
        {isModalContactOpen && (
          <div 
            onClick={() => setIsModalContactOpen(false)}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-blue-100 bg-opacity-50 rounded-lg p-1 z-50 cursor-pointer max-w-sm w-full h-45 flex items-center justify-center"
          >
            <div 
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full h-full overflow-hidden"
            >
              <div className="relative">
                <div className="p-6 flex flex-col gap-4">
                  <h2 className="text-lg font-bold text-neutral-900">Informações de Contato</h2>
                  <p className="text-sm text-neutral-700">
                    <strong>Email:</strong> {profile.email}
                  </p>
                  <p className="text-sm text-neutral-700">
                    <strong>Telefone:</strong> {profile.phone}
                  </p>
                </div>

                <button
                  onClick={() => setIsModalContactOpen(false)}
                  className="text-sm bg-blue-600 bg-opacity-60 hover:bg-blue-800 hover:cursor-pointer text-white rounded px-4 py-1 absolute top-32 right-4 transition-colors"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}

    </section>
  )
}