import type { AnchorHTMLAttributes } from 'react'
import { site } from '../data/portfolio'

/** Todos os botões de currículo baixam o mesmo PDF. */
export function ResumeLink(props: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'download'>) {
  return <a href={site.resume.href} download="curriculo-luiz-otavio.pdf" type="application/pdf" {...props} />
}
