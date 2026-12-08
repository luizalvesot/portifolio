import { services } from '../data/portfolio'
import { ResumeLink } from './ResumeLink'

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="grid grid-cols-1 gap-x-6 gap-y-14 border-y border-border-soft bg-surface px-(--gutter) py-20 xl:grid-cols-12 xl:py-28"
    >
      <div className="flex flex-col gap-5 xl:col-span-5">
        <p className="section-label m-0">// serviços</p>
        <h2 id="servicos-titulo" className="h2 xl:w-[547px]">
          {services.title}
        </h2>
        <p className="m-0 max-w-[440px] text-[18px] leading-[1.6] text-text xl:min-h-[152px]">{services.intro}</p>
      </div>

      <ul className="on-navy m-0 flex list-none flex-col rounded-board bg-navy px-6 py-3 text-white md:px-9 xl:col-span-6 xl:col-start-7">
        {services.items.map((item, i) => (
          <li key={item.title} className={`flex flex-col gap-2 py-6 ${i > 0 ? 'border-t border-navy-line' : ''}`}>
            <h3 className="m-0 text-service font-semibold tracking-[-0.02em]">{item.title}</h3>
            <p className="m-0 text-[16px] leading-normal text-muted-on-navy">{item.description}</p>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-6 xl:col-span-12 xl:grid-cols-2">
        <div className="flex flex-col items-start gap-6 rounded-card border border-border p-7 md:flex-row md:items-end md:justify-between md:p-9">
          <div className="flex flex-col gap-[10px]">
            <p className="m-0 font-mono text-[13px] text-muted">{services.recruiter.label}</p>
            <p className="m-0 text-card leading-[1.2] font-semibold tracking-[-0.025em]">{services.recruiter.text}</p>
          </div>
          <ResumeLink data-umami-event-local="servicos" className="btn btn-primary w-full shrink-0 md:w-auto">{services.recruiter.cta}</ResumeLink>
        </div>
        <div className="flex flex-col items-start gap-6 rounded-card bg-tint p-7 md:flex-row md:items-end md:justify-between md:p-9">
          <div className="flex flex-col gap-[10px]">
            <p className="m-0 font-mono text-[13px] text-primary-ink">{services.client.label}</p>
            <p className="m-0 text-card leading-[1.2] font-semibold tracking-[-0.025em]">{services.client.text}</p>
          </div>
          <a href="#contato" data-umami-event="orcamento" className="btn btn-navy w-full shrink-0 md:w-auto">
            {services.client.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
