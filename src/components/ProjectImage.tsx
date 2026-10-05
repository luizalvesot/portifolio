import type { Project } from '../data/portfolio'

type Props = {
  project: Project
  /** Texto do placeholder enquanto não há print */
  placeholder: string
  placeholderClassName: string
}

/** Print do projeto em 16:10, ou o placeholder do design quando ainda não há imagem. */
export function ProjectImage({ project, placeholder, placeholderClassName }: Props) {
  if (project.image) {
    return (
      <img
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        loading="lazy"
        decoding="async"
        className="block aspect-[16/10] w-full rounded-btn object-cover"
      />
    )
  }
  return (
    <div className="flex aspect-[16/10] items-center justify-center rounded-btn bg-placeholder">
      <span className={`font-mono text-muted ${placeholderClassName}`}>{placeholder}</span>
    </div>
  )
}
