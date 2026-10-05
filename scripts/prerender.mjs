// Pré-renderiza as rotas em HTML estático depois do `vite build`.
// Gera dist/index.html, dist/projetos/<slug>/index.html e dist/sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, getPageMeta, prerenderRoutes, renderHeadTags, site } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)
const template = await readFile(join(dist, 'index.html'), 'utf8')

for (const route of prerenderRoutes) {
  const meta = getPageMeta(route)
  const html = template
    .replace('<!--app-head-->', () => renderHeadTags(meta))
    .replace('<!--app-html-->', () => render(route))
  const file = route === '/' ? join(dist, 'index.html') : join(dist, route, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`prerender: ${route} -> ${file.replace(root + '/', '')}`)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${prerenderRoutes
  .map((route) => `  <url>\n    <loc>${site.url}${route}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
console.log('prerender: sitemap.xml')

await rm(ssrDir, { recursive: true, force: true })
