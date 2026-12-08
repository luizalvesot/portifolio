import { featuredProject, otherProjects, profile } from '../data/portfolio'
import { FeaturedProject } from './FeaturedProject'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="flex flex-col gap-11 px-(--gutter) py-20 xl:pt-[120px] xl:pb-28">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-[10px]">
          <p className="section-label m-0">// projetos</p>
          <h2 id="projetos-titulo" className="h2">
            O que eu já construí
          </h2>
        </div>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer" data-umami-event="github" data-umami-event-local="projetos" className="link-sm shrink-0 whitespace-nowrap">
          Todos os repositórios ↗
        </a>
      </div>

      <FeaturedProject project={featuredProject} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {otherProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}
