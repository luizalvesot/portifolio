import { useEffect, useId, useState, type ReactNode } from 'react'
import { DownloadIcon, MenuIcon, CloseIcon } from './icons'
import { ResumeLink } from './ResumeLink'

const navItems = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

/** Casca comum do header (76px, fundo --bg, borda inferior), usada na home e na página de projeto. */
export function HeaderShell({ children }: { children: ReactNode }) {
  return (
    <header className="relative z-20 flex h-[76px] items-center justify-between border-b border-border-soft bg-bg px-(--gutter)">
      {children}
    </header>
  )
}

function Logo() {
  return (
    <a
      href="#topo"
      className="inline-flex items-center gap-px font-mono text-[17px] font-medium"
    >
      <span className="text-sky">~/</span>luizotavio
      <span
        aria-hidden="true"
        className="ml-[5px] h-[19px] w-[9px] animate-blink rounded-[1px] bg-primary motion-reduce:animate-none"
      />
    </a>
  )
}

function ResumeButton({ className = '' }: { className?: string }) {
  return (
    <ResumeLink
      data-umami-event-local="menu"
      className={`inline-flex h-10 items-center gap-2 rounded-nav-btn border border-border-strong bg-surface px-[14px] font-mono text-[13px] ${className}`}
    >
      curriculo.pdf
      <DownloadIcon />
    </ResumeLink>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <HeaderShell>
      <Logo />

      {/* ≥768px: navegação completa */}
      <nav aria-label="Principal" className="hidden items-center gap-8 text-[15px] font-medium md:flex">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <ResumeButton />
      </nav>

      {/* <768px: menu compacto */}
      <button
        type="button"
        className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-nav-btn border border-border-strong bg-surface text-ink md:hidden"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <nav
        id={menuId}
        aria-label="Principal"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border-soft bg-bg px-(--gutter) pb-5 md:hidden"
      >
        <ul className="m-0 flex list-none flex-col p-0 text-[17px] font-medium">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="block py-3" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ResumeButton className="mt-2 w-full justify-center" />
      </nav>
    </HeaderShell>
  )
}
