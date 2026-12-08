import { contact, profile, site } from '../data/portfolio'

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

export function Footer() {
  return (
    <footer
      id="contato"
      aria-labelledby="contato-titulo"
      className="on-navy flex flex-col gap-7 bg-navy px-(--gutter) pt-[72px] pb-9 text-white"
    >
      <p className="m-0 font-mono text-[14px] text-sky">// contato</p>
      <h2
        id="contato-titulo"
        className="m-0 text-[36px] leading-[1.05] font-semibold tracking-[-0.045em] md:text-contact"
      >
        {contact.title.before}
        <span className="text-sky">{contact.title.highlight}</span>
      </h2>
      <a
        href={`mailto:${profile.email}`}
        data-umami-event="email"
        className="self-start text-[20px] font-medium tracking-[-0.02em] break-all text-white underline decoration-sky decoration-2 underline-offset-[7px] hover:text-white md:text-card"
      >
        {profile.email}
      </a>
      <ul className="m-0 flex list-none flex-wrap gap-x-8 gap-y-3 p-0 text-[17px] font-medium">
        <li>
          <a href={profile.links.github} {...external} data-umami-event="github" data-umami-event-local="contato" className="text-white hover:text-white">
            GitHub ↗
          </a>
        </li>
        <li>
          <a href={profile.links.linkedin} {...external} data-umami-event="linkedin" data-umami-event-local="contato" className="text-white hover:text-white">
            LinkedIn ↗
          </a>
        </li>
        <li>
          <a href={profile.links.whatsapp} {...external} data-umami-event="whatsapp" data-umami-event-local="contato" className="text-white hover:text-white">
            WhatsApp ↗
          </a>
        </li>
      </ul>
      <div className="mt-auto flex flex-col gap-2 border-t border-navy-line-soft pt-7 font-mono text-[13px] text-muted-on-navy md:flex-row md:justify-between">
        <span>
          © {site.year} {profile.name}
        </span>
        <span>último commit · {site.updatedAt}</span>
      </div>
    </footer>
  )
}
