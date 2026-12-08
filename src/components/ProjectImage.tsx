import { useCallback, useState } from 'react'
import { projectImages, type Project } from '../data/portfolio'
import { ImageLightbox } from './ImageLightbox'

type Props = {
  project: Project
  /** Texto do placeholder enquanto não há print */
  placeholder: string
  placeholderClassName: string
}

/** Print do projeto em 16:10 (clique amplia no lightbox), ou o placeholder do design quando ainda não há imagem. */
export function ProjectImage({ project, placeholder, placeholderClassName }: Props) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  if (project.image) {
    return (
      <>
        <button
          type="button"
          aria-label={`Ampliar imagem de ${project.title}`}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="group block w-full cursor-zoom-in overflow-hidden rounded-btn border-0 bg-transparent p-0"
        >
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
            className="block aspect-[16/10] w-full object-cover transition-transform duration-300 ease-[ease] group-hover:scale-[1.02]"
          />
        </button>
        {open && <ImageLightbox images={projectImages(project)} startIndex={0} title={project.title} onClose={close} />}
      </>
    )
  }
  return (
    <div className="flex aspect-[16/10] items-center justify-center rounded-btn bg-placeholder">
      <span className={`font-mono text-muted ${placeholderClassName}`}>{placeholder}</span>
    </div>
  )
}
