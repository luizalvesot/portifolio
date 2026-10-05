import { stack } from '../data/portfolio'
import { SparkleIcon } from './icons'

/**
 * Faixa de tecnologias: a lista é renderizada duas vezes e a trilha anda -50% em loop.
 * A segunda cópia é escondida de leitores de tela. Pausa no hover.
 * Por decisão de produto, continua animando mesmo com prefers-reduced-motion.
 */
export function TechMarquee() {
  const items = [...stack, ...stack]

  return (
    <section aria-label="Tecnologias" className="box-content flex h-[92px] items-center overflow-hidden border-y border-border-soft bg-surface">
      <ul data-marquee className="m-0 flex w-max list-none animate-marquee gap-11 p-0 hover:[animation-play-state:paused]">
        {items.map((tech, i) => (
          <li
            key={`${tech.name}-${i}`}
            aria-hidden={i >= stack.length || undefined}
            className="inline-flex items-center gap-3 font-mono text-[17px] font-medium whitespace-nowrap text-text"
          >
            {tech.logo ? (
              <img src={tech.logo} alt="" width={24} height={24} loading="lazy" decoding="async" className="h-6 w-6 max-w-none shrink-0" />
            ) : (
              <SparkleIcon className="shrink-0" />
            )}
            {tech.name}
          </li>
        ))}
      </ul>
    </section>
  )
}
