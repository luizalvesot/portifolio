import { useEffect, useRef, type RefObject } from 'react'

/**
 * Comportamento comum dos modais: foco preso, fecha com Esc, trava o scroll do body
 * e devolve o foco a quem abriu. `onKey` recebe as demais teclas (ex.: setas da galeria).
 */
export function useDialog(
  dialogRef: RefObject<HTMLElement | null>,
  initialFocusRef: RefObject<HTMLElement | null>,
  onClose: () => void,
  onKey?: (e: KeyboardEvent) => void,
) {
  // Ref para o efeito não reexecutar (e roubar o foco) a cada render do pai
  const handlers = useRef({ onClose, onKey })
  useEffect(() => {
    handlers.current = { onClose, onKey }
  })

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const { overflow, paddingRight } = document.body.style
    // Compensa a largura da barra de rolagem para o layout não "pular"
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    initialFocusRef.current?.focus()

    const keydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handlers.current.onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) {
        handlers.current.onKey?.(e)
        return
      }
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])',
      )
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', keydown)

    return () => {
      document.removeEventListener('keydown', keydown)
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      previouslyFocused?.focus()
    }
  }, [dialogRef, initialFocusRef])
}
