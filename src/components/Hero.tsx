import { useCallback, useState } from 'react'
import { hero, profile, site } from '../data/portfolio'
import { ArrowDownIcon } from './icons'
import { PhotoModal } from './PhotoModal'
import { ResumeLink } from './ResumeLink'

export function Hero() {
  const [photoOpen, setPhotoOpen] = useState(false)
  const closePhoto = useCallback(() => setPhotoOpen(false), [])

  return (
    <section id="topo" className="flex flex-col gap-10 px-(--gutter) pt-14 pb-16 xl:pt-[88px] xl:pb-24">
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label={`Ampliar foto de ${profile.name}`}
          aria-haspopup="dialog"
          onClick={() => setPhotoOpen(true)}
          className="h-12 w-12 shrink-0 cursor-pointer rounded-full border-0 bg-transparent p-0 transition-transform duration-[250ms] ease-[ease] hover:scale-[1.18] focus-visible:outline-offset-4"
        >
          <img
            src={profile.photo.small}
            alt=""
            width={48}
            height={48}
            className="block h-12 w-12 rounded-full object-cover shadow-avatar"
          />
        </button>
        <p className="m-0 flex flex-wrap items-center gap-x-[14px] gap-y-1 font-mono text-[14px] text-muted">
          <span>{profile.location}</span>
          <span aria-hidden="true" className="text-sep">
            /
          </span>
          <span>{profile.workModes}</span>
        </p>
      </div>

      {photoOpen && <PhotoModal onClose={closePhoto} />}

      <h1 className="m-0 text-[clamp(40px,12vw,72px)] leading-none font-semibold tracking-[-0.055em] text-ink md:text-[clamp(56px,9vw,132px)] md:whitespace-nowrap xl:text-display">
        {profile.name}
        <span className="text-primary">.</span>
      </h1>

      <div className="grid grid-cols-1 items-start gap-x-6 border-t border-border pt-2 xl:grid-cols-12">
        <div className="flex flex-col gap-8 pt-8 xl:col-span-7">
          <p className="m-0 text-[26px] leading-[1.25] font-medium tracking-[-0.025em] text-ink md:text-hero">
            {hero.tagline.before}
            <span className="text-primary">{hero.tagline.highlight}</span>
            {hero.tagline.after}
          </p>
          <div className="flex flex-col gap-[14px] md:flex-row md:items-center">
            <a href="#projetos" data-umami-event="ver-projetos" className="btn btn-primary">
              Ver projetos
              <ArrowDownIcon />
            </a>
            <ResumeLink data-umami-event-local="hero" className="btn btn-ghost">Baixar currículo</ResumeLink>
            <div className="mt-2 flex gap-5 text-[15px] font-medium md:mt-0 md:ml-[14px]">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" data-umami-event="github" data-umami-event-local="hero">
                GitHub ↗
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" data-umami-event="linkedin" data-umami-event-local="hero">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        <aside
          aria-label="O que estou fazendo agora"
          className="mt-8 overflow-hidden rounded-file border border-border bg-surface xl:col-span-4 xl:col-start-9"
        >
          <div className="flex items-center justify-between border-b border-border bg-surface-muted px-4 py-[10px] font-mono text-[12px] text-muted">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
              agora.md
            </span>
            <span>{site.updatedAt}</span>
          </div>
          <ul className="m-0 flex list-none flex-col gap-[14px] px-5 pt-5 pb-[22px] text-[16px] leading-[1.45] text-text">
            {hero.now.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="font-mono text-primary">
                  →
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
