// Footer.tsx

import { profile } from '../data/resume'

export function Footer() {
  const year = new Date().getFullYear() // ano dinâmico — nunca fica desatualizado

  return (
    <footer className="border-t border-blue-600 bg-neutral-800/90 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">

        <div className="flex gap-5">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
             className="text-xs text-neutral-300 hover:text-neutral-700 transition-colors">
            linkedin ↗
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer"
             className="text-xs text-neutral-300 hover:text-neutral-700 transition-colors">
            github ↗
          </a>
          <span className="text-xs text-neutral-300">{profile.email}</span>
          <span className="text-xs text-neutral-300">{profile.phone}</span>
        </div>

        <span className="text-xs text-neutral-300">
          © {year} {profile.name}
        </span>

      </div>
    </footer>
  )
}