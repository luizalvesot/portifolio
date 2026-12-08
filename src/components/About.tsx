import { about, site } from '../data/portfolio'
import { DownloadIcon } from './icons'
import { ResumeLink } from './ResumeLink'

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="grid grid-cols-1 gap-x-6 gap-y-12 px-(--gutter) py-20 xl:grid-cols-12 xl:pt-[120px] xl:pb-28"
    >
      <div className="flex flex-col gap-7 xl:col-span-6">
        <p className="section-label m-0">// sobre</p>
        <h2 id="sobre-titulo" className="h2">
          {about.title[0]}
          <br />
          {about.title[1]}
        </h2>
        <div className="flex flex-col gap-5 text-[18px] leading-[1.65] text-text md:text-[19px]">
          {about.paragraphs.map((p) => (
            <p key={p} className="m-0">
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-6 xl:col-span-5 xl:col-start-8 xl:pt-11">
        <dl className="m-0 grid grid-cols-[104px_1fr] text-[16px] md:grid-cols-[120px_1fr]">
          {about.facts.map((fact, i) => {
            const last = i === about.facts.length - 1 ? 'border-b' : ''
            return [
              <dt key={`${fact.label}-dt`} className={`border-t border-border py-4 font-mono text-[13px] text-muted ${last}`}>
                {fact.label}
              </dt>,
              <dd key={`${fact.label}-dd`} className={`m-0 border-t border-border py-4 font-medium ${last}`}>
                {fact.value}
              </dd>,
            ]
          })}
        </dl>
        <ResumeLink data-umami-event-local="sobre" className="flex min-h-[72px] flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-board bg-primary px-6 py-3 text-white hover:text-white">
          <span className="flex items-center gap-[14px] text-[18px] font-semibold">
            <DownloadIcon size={22} strokeWidth={2} />
            Baixar currículo completo
          </span>
          <span className="font-mono text-[13px]">
            {site.resume.fileName} · {site.resume.size}
          </span>
        </ResumeLink>
      </div>
    </section>
  )
}
