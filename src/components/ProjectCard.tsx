import { Link } from 'react-router'
import { projectPath, type Project } from '../data/portfolio'
import { ProjectImage } from './ProjectImage'
import { Tags } from './Tags'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-5 rounded-card border border-border bg-surface p-4 transition-[border-color] duration-200 ease-[ease] hover:border-border-strong">
      <ProjectImage project={project} placeholder="[PRINT]" placeholderClassName="text-[13px]" />
      <div className="flex flex-col gap-[10px] px-2">
        <h3 className="m-0 text-card font-semibold tracking-[-0.03em]">{project.title}</h3>
        <p className="m-0 text-[16px] leading-normal text-text">{project.description}</p>
        <Tags tags={project.tags} className="mt-1" />
      </div>
      <div className="mt-auto flex gap-6 border-t border-border-softer px-2 pt-3 pb-1">
        <Link
          to={projectPath(project.slug)}
          data-umami-event="projeto-detalhes"
          data-umami-event-projeto={project.slug}
          className="link-sm"
          aria-label={`Detalhes de ${project.title}`}
        >
          Detalhes →
        </Link>
        {project.links.github && (
          <a
            href={project.links.github}
            data-umami-event="projeto-codigo"
            data-umami-event-projeto={project.slug}
            target="_blank"
            rel="noopener noreferrer"
            className="link-sm"
            aria-label={`GitHub de ${project.title}`}
          >
            GitHub ↗
          </a>
        )}
        {project.links.demo && (
          <a
            href={project.links.demo}
            data-umami-event="projeto-demo"
            data-umami-event-projeto={project.slug}
            target="_blank"
            rel="noopener noreferrer"
            className="link-sm"
            aria-label={`Demo de ${project.title}`}
          >
            Demo ↗
          </a>
        )}
      </div>
    </article>
  )
}
