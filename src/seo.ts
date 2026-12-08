// Metadados por rota. Usado no pré-render (HTML estático) e no cliente (navegação SPA).
import { profile, projectPath, projects, site, stack } from './data/portfolio'

export type PageMeta = {
  title: string
  description: string
  path: string
}

export function getPageMeta(pathname: string): PageMeta | null {
  if (pathname === '/') {
    return { title: site.title, description: site.description, path: '/' }
  }
  const match = pathname.match(/^\/projetos\/([^/]+)\/?$/)
  const project = match && projects.find((p) => p.slug === match[1])
  if (project) {
    return {
      title: `${project.title} · ${profile.name}`,
      description: project.description,
      path: projectPath(project.slug),
    }
  }
  return null
}

/** Rotas pré-renderizadas no build (e listadas no sitemap). */
export const prerenderRoutes = ['/', ...projects.map((p) => projectPath(p.slug))]

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Tags do <head> de uma página, como string HTML (pré-render). */
export function renderHeadTags(meta: PageMeta): string {
  const url = `${site.url}${meta.path === '/' ? '/' : meta.path}`
  const image = `${site.url}${site.ogImage}`
  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.path === '/' ? 'profile' : 'article'}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${escape(profile.name)}" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1485" />`,
    `<meta property="og:image:height" content="1678" />`,
    `<meta property="og:image:alt" content="${escape(profile.photo.alt)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escape(meta.title)}" />`,
    `<meta name="twitter:description" content="${escape(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
  if (meta.path === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(personJsonLd()).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.jobTitle,
    url: site.url,
    image: `${site.url}${site.ogImage}`,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.address.locality,
      addressRegion: profile.address.region,
      addressCountry: profile.address.country,
    },
    worksFor: { '@type': 'Organization', name: profile.worksFor },
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.alumniOf },
    knowsAbout: stack.map((t) => t.name),
    sameAs: [profile.links.github, profile.links.linkedin],
  }
}

/** Atualiza título e metas no cliente ao trocar de rota (o HTML inicial já vem pré-renderizado). */
export function applyPageMeta(meta: PageMeta) {
  const url = `${site.url}${meta.path}`
  document.title = meta.title
  const set = (selector: string, attr: string, value: string) =>
    document.head.querySelector(selector)?.setAttribute(attr, value)
  set('meta[name="description"]', 'content', meta.description)
  set('link[rel="canonical"]', 'href', url)
  set('meta[property="og:title"]', 'content', meta.title)
  set('meta[property="og:description"]', 'content', meta.description)
  set('meta[property="og:url"]', 'content', url)
  set('meta[name="twitter:title"]', 'content', meta.title)
  set('meta[name="twitter:description"]', 'content', meta.description)
}
