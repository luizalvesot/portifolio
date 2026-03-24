// Footer.tsx

import { profile } from '../data/resume'

export function Footer() {
  const year = new Date().getFullYear() // ano dinâmico — nunca fica desatualizado

  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">

        <div className="flex gap-5">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
             className="text-xs text-neutral-400 hover:text-neutral-700 transition-colors">
            linkedin ↗
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer"
             className="text-xs text-neutral-400 hover:text-neutral-700 transition-colors">
            github ↗
          </a>
          <a href={`mailto:${profile.email}`}
             className="text-xs text-neutral-400 hover:text-neutral-700 transition-colors">
            email ↗
          </a>
        </div>

        <span className="text-xs text-neutral-300">
          © {year} {profile.name}
        </span>

      </div>
    </footer>
  )
}