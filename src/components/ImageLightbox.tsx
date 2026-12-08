import { useRef, useState } from 'react'
import type { ProjectImageItem } from '../data/portfolio'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './icons'
import { useDialog } from './useDialog'

type Props = {
  images: ProjectImageItem[]
  startIndex: number
  title: string
  onClose: () => void
}

// No celular as setas ficam embaixo para não cobrir o print; do md em diante, nas laterais
const navButton =
  'absolute bottom-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white-35 bg-white-10 text-white md:top-1/2 md:bottom-auto md:h-12 md:w-12 md:-translate-y-1/2'

/** Prints do projeto em tamanho grande, com navegação por setas (teclado e botões). */
export function ImageLightbox({ images, startIndex, title, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [index, setIndex] = useState(startIndex)
  const multiple = images.length > 1
  const go = (step: number) => setIndex((i) => (i + step + images.length) % images.length)

  useDialog(dialogRef, closeRef, onClose, (e) => {
    if (!multiple) return
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  })

  const image = images[index]

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Imagens de ${title}`}
      onClick={(e) => {
        if (!(e.target as Element).closest('img, button')) onClose()
      }}
      className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-overlay px-3 py-16 backdrop-blur-[6px] md:px-20"
    >
      <figure className="m-0 flex w-full max-w-[1600px] animate-zoom-in flex-col items-center gap-4">
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className="block max-h-[calc(100dvh-160px)] w-auto max-w-full rounded-btn object-contain shadow-photo"
        />
        <figcaption className="text-center font-mono text-[13px] text-tint-strong md:text-[14px]">
          {multiple && (
            <span aria-live="polite">
              {index + 1} / {images.length} ·{' '}
            </span>
          )}
          {image.alt}
        </figcaption>
      </figure>

      {multiple && (
        <>
          <button type="button" aria-label="Imagem anterior" onClick={() => go(-1)} className={`${navButton} left-[calc(50%-56px)] md:left-6`}>
            <ChevronLeftIcon />
          </button>
          <button type="button" aria-label="Próxima imagem" onClick={() => go(1)} className={`${navButton} right-[calc(50%-56px)] md:right-6`}>
            <ChevronRightIcon />
          </button>
        </>
      )}

      <button
        ref={closeRef}
        type="button"
        aria-label="Fechar imagem"
        onClick={onClose}
        className="absolute top-3 right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white-35 bg-white-10 text-white md:top-6 md:right-6"
      >
        <CloseIcon />
      </button>
    </div>
  )
}
