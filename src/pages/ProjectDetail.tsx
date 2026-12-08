import { useCallback, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { HeaderShell } from '../components/Header'
import { CodeIcon, PlayIcon } from '../components/icons'
import { ImageLightbox } from '../components/ImageLightbox'
import { Tags } from '../components/Tags'
import { projectImages, projectPath, projects } from '../data/portfolio'

export function ProjectDetail() {
  const { slug } = useParams()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) return <Navigate to="/" replace />

  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const meta = [project.featured ? 'Destaque' : null, project.year, project.type].filter(Boolean).join(' · ')
  // No lightbox a galeria vem depois do print principal
  const galleryOffset = project.image ? 1 : 0
  const thumbs = [0, 1, 2].map((i) => ({ label: `[PRINT ${i + 1}]`, image: project.gallery?.[i] }))

  return (
    <>
      <HeaderShell>
        <Link to="/#projetos" className="inline-flex items-center gap-2 text-[15px] font-medium">
          ← Voltar aos projetos
        </Link>
        <span className="font-mono text-[13px] text-muted">
          Projeto {index + 1} de {projects.length}
        </span>
      </HeaderShell>

      <main>
        <section className="flex flex-col gap-8 px-(--gutter) pt-14 pb-10 xl:flex-row xl:items-end xl:justify-between xl:gap-12 xl:pt-[72px] xl:pb-12">
          <div className="flex max-w-[820px] flex-col gap-4">
            <p className="m-0 font-mono text-[13px] text-primary">{meta}</p>
            <h1 className="m-0 text-[44px] leading-none font-bold tracking-[-0.04em] [font-feature-settings:'ss01'] md:text-[72px]">
              {project.title}
            </h1>
            <p className="m-0 text-[20px] leading-normal text-text">{project.description}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 md:flex-row">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="projeto-codigo"
                data-umami-event-projeto={project.slug}
                className="btn btn-ghost"
              >
                <CodeIcon />
                Código no GitHub
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="projeto-demo"
                data-umami-event-projeto={project.slug}
                className="btn btn-primary"
              >
                Ver demo ↗
              </a>
            )}
          </div>
        </section>

        <section aria-label="Demonstração" className="flex flex-col gap-4 px-(--gutter)">
          {project.video ? (
            <video
              src={project.video}
              poster={project.image?.src}
              aria-label={`Vídeo de demonstração de ${project.title}`}
              controls
              playsInline
              preload="none"
              onPlay={() => window.umami?.track('video-play', { projeto: project.slug })}
              className="block aspect-video w-full rounded-nav-btn bg-navy xl:aspect-auto xl:h-[720px]"
            />
          ) : project.image ? null /* Com prints e sem vídeo: só as miniaturas */ : (
            <div className="flex aspect-video items-center justify-center rounded-nav-btn bg-navy xl:aspect-auto xl:h-[720px]">
              <div className="flex flex-col items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-ink md:h-20 md:w-20"
                >
                  <PlayIcon />
                </span>
                <span className="font-mono text-[14px] text-muted-on-navy">[VÍDEO DE DEMONSTRAÇÃO · 30–60s]</span>
              </div>
            </div>
          )}
          <ul className="m-0 grid list-none grid-cols-3 gap-3 p-0 md:gap-4">
            {thumbs.map((thumb, i) => (
              <li
                key={thumb.label}
                className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-nav-btn bg-placeholder"
              >
                {thumb.image ? (
                  <button
                    type="button"
                    aria-label={`Ampliar ${thumb.image.alt}`}
                    aria-haspopup="dialog"
                    onClick={() => setLightboxIndex(galleryOffset + i)}
                    className="group h-full w-full cursor-zoom-in border-0 bg-transparent p-0"
                  >
                    <img
                      src={thumb.image.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={320}
                      height={200}
                      className="h-full w-full object-cover transition-transform duration-300 ease-[ease] group-hover:scale-[1.04]"
                    />
                  </button>
                ) : (
                  <span className="font-mono text-[12px] text-muted">{thumb.label}</span>
                )}
              </li>
            ))}
          </ul>
          {lightboxIndex !== null && (
            <ImageLightbox
              images={projectImages(project)}
              startIndex={lightboxIndex}
              title={project.title}
              onClose={closeLightbox}
            />
          )}
        </section>

        <section className="grid grid-cols-1 gap-x-6 gap-y-12 px-(--gutter) pt-20 pb-24 xl:grid-cols-12 xl:pt-24 xl:pb-[120px]">
          <div className="flex flex-col gap-12 xl:col-span-7">
            <div className="flex flex-col gap-3">
              <h2 className="m-0 text-[28px] font-bold tracking-[-0.02em] [font-feature-settings:'ss01']">Contexto</h2>
              <p className="m-0 text-[18px] leading-[1.6] text-text">{project.context}</p>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="m-0 text-[28px] font-bold tracking-[-0.02em] [font-feature-settings:'ss01']">O que eu fiz</h2>
              <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-[18px] leading-[1.6] text-text">
                {project.whatIDid.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="m-0 text-[28px] font-bold tracking-[-0.02em] [font-feature-settings:'ss01']">Resultado</h2>
              <p className="m-0 text-[18px] leading-[1.6] text-text">{project.result}</p>
            </div>
          </div>

          <aside
            aria-label="Ficha do projeto"
            className="flex flex-col gap-7 self-start rounded-card border border-border-softer bg-surface p-6 md:p-8 xl:col-span-4 xl:col-start-9"
          >
            <dl className="m-0 grid grid-cols-[96px_1fr] gap-y-[14px] text-[15px]">
              <dt className="text-muted">Papel</dt>
              <dd className="m-0 font-medium">{project.role}</dd>
              <dt className="text-muted">Duração</dt>
              <dd className="m-0 font-medium">{project.duration}</dd>
              <dt className="text-muted">Status</dt>
              <dd className="m-0 font-medium">{project.status}</dd>
            </dl>
            <div className="flex flex-col gap-3">
              <p className="m-0 font-mono text-[13px] text-muted">Stack</p>
              <Tags tags={project.tags} />
            </div>
            <Link
              to={projectPath(next.slug)}
              className="border-t border-border-softer pt-5 text-[15px] font-medium"
            >
              Próximo projeto →
            </Link>
          </aside>
        </section>
      </main>
    </>
  )
}
