import { useRef } from 'react'
import { profile } from '../data/portfolio'
import { CloseIcon } from './icons'
import { useDialog } from './useDialog'

type Props = { onClose: () => void }

/**
 * Modal da foto. Só é montado quando aberto (não existe no HTML pré-renderizado).
 * Foco preso, fecha com Esc / clique fora / X, trava o scroll do body e devolve o foco a quem abriu.
 */
export function PhotoModal({ onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useDialog(dialogRef, closeRef, onClose)

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={profile.photo.alt}
      onClick={(e) => {
        if (!(e.target as Element).closest('figure')) onClose()
      }}
      className="fixed inset-0 z-50 flex animate-fade-in items-start justify-center bg-overlay px-5 pt-[120px] backdrop-blur-[6px]"
    >
      <figure className="m-0 flex animate-zoom-in flex-col items-center gap-4">
        <img
          src={profile.photo.large}
          alt={profile.photo.alt}
          width={380}
          height={380}
          className="aspect-square w-[380px] max-w-full rounded-photo border-4 border-white object-cover shadow-photo"
        />
        <figcaption className="font-mono text-[14px] text-tint-strong">
          {profile.name} · {profile.location}
        </figcaption>
      </figure>
      <button
        ref={closeRef}
        type="button"
        aria-label="Fechar foto"
        onClick={onClose}
        className="absolute top-5 right-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white-35 bg-white-10 text-white md:top-8 md:right-8"
      >
        <CloseIcon />
      </button>
    </div>
  )
}
