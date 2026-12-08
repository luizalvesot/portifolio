import type { AnchorHTMLAttributes } from 'react'
import { site } from '../data/portfolio'

/** Todos os botões de currículo baixam o mesmo PDF. O clique é contado no Umami como "baixar-curriculo". */
export function ResumeLink(props: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'download'>) {
  return <a href={site.resume.href} download="curriculo-luiz-otavio.pdf" type="application/pdf" data-umami-event="baixar-curriculo" {...props} />
}
