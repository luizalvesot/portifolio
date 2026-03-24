// Blog.tsx
// Seção de blog — mostra artigos ou um estado vazio elegante.

import { blogPosts, type BlogPost } from '../data/resume'

export function Blog() {
  return (
    <section id="blog" className="border-t border-neutral-200">
      <div className="max-w-5xl mx-auto px-6 py-16">

        <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-widest mb-10">
          blog
        </h2>

        {/* Renderização condicional — conceito importante do React.
            Se blogPosts estiver vazio, mostra o estado vazio.
            Quando você adicionar posts no resume.ts, eles aparecem automaticamente. */}
        {blogPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
            <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center">
              <span className="text-neutral-400 text-lg">✍</span>
            </div>
            <p className="text-sm text-neutral-400">artigos em produção</p>
            <p className="text-xs text-neutral-300 max-w-xs">
              em breve: integrações Asterisk, Docker na prática e desenvolvimento com Laravel
            </p>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-neutral-100">
            {blogPosts.map((post: BlogPost) => (
              <a
                key={post.id}
                href={`/blog/${post.slug}`}
                className="flex items-center justify-between py-4 group"
              >
                <span className="text-sm text-neutral-700 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </span>
                <span className="text-xs text-neutral-400 flex-shrink-0 ml-4">{post.date}</span>
              </a>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}