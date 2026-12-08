import { Link } from 'react-router'
import { projectPath, type Project } from '../data/portfolio'
import { ProjectImage } from './ProjectImage'
import { Tags } from './Tags'

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-1 gap-x-6 gap-y-2 rounded-featured border border-border bg-surface p-4 md:p-5 xl:grid-cols-12 xl:gap-y-0">
      <div className="xl:col-span-7">
        <ProjectImage project={project} placeholder="[PRINT PRINCIPAL DO PROJETO]" placeholderClassName="text-[14px]" />
      </div>
      <div className="flex flex-col gap-[22px] px-1 pt-4 pb-2 md:p-5 md:pb-4 xl:col-span-5">
        <p className="m-0 flex gap-3 font-mono text-[13px] text-muted">
          <span className="text-primary">★ destaque</span>
          <span>{project.year}</span>
          <span>{project.type}</span>
        </p>
        <div className="flex flex-col gap-3">
          <h3 className="m-0 text-[30px] leading-[1.05] font-semibold tracking-[-0.035em] md:text-featured">
            {project.title}
          </h3>
          <p className="m-0 text-[18px] leading-[1.55] text-text">{project.description}</p>
        </div>
        <dl className="m-0 grid grid-cols-[100px_1fr] gap-y-[10px] text-[15px]">
          <dt className="text-muted">Papel</dt>
          <dd className="m-0 font-medium">{project.role}</dd>
        </dl>
        <Tags tags={project.tags} />
        <div className="mt-auto flex flex-col gap-3 md:flex-row">
          <Link
            to={projectPath(project.slug)}
            data-umami-event="projeto-detalhes"
            data-umami-event-projeto={project.slug}
            className="btn btn-primary"
          >
            Ver detalhes
          </Link>
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="projeto-codigo"
              data-umami-event-projeto={project.slug}
              className="btn btn-ghost"
            >
              Código
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="projeto-demo"
              data-umami-event-projeto={project.slug}
              className="btn btn-ghost"
            >
              Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
