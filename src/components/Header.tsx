import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { Logo } from './Logo'
import { nav, salon } from '../data'
import { useCart } from '../cart'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function Header() {
  const [open, setOpen] = useState(false)
  const { count, setOpen: setCartOpen } = useCart()

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-gold-bar text-[13px] text-white">
        <div className="mx-auto flex max-w-[1410px] items-center justify-between gap-3 overflow-hidden px-5 py-3">
          <div className="flex min-w-0 items-center gap-x-5 text-[12px] sm:text-[13px]">
            <a href={`mailto:${salon.email}`} className="truncate text-white no-underline">
              {salon.email}
            </a>
            <a href={`tel:${salon.phone.replace(/\D/g, '')}`} className="hidden text-white no-underline sm:inline">
              {salon.phone}
            </a>
            <span className="hidden md:inline">{salon.whatsappLabel}</span>
          </div>
          <p className="m-0 shrink-0 tracking-[0.04em]">Siga-nos</p>
        </div>
      </div>

      <div className="border-b border-black/5 bg-white/90 shadow-[0_8px_24px_rgba(0,0,0,0.05)] backdrop-blur-md">
        <div className="mx-auto flex h-[88px] max-w-[1410px] items-center justify-between px-5">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-display text-[13px] font-medium tracking-[0.18em] uppercase no-underline ${
                    isActive ? 'text-gold' : 'text-nav hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              size="icon-lg"
              className="relative rounded-full"
              aria-label={`Abrir carrinho${count ? `, ${count} itens` : ''}`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag />
              {count > 0 ? (
                <Badge className="absolute -top-1 -right-1 h-5 min-w-5 rounded-full bg-gold px-1 text-[11px] text-white">
                  {count}
                </Badge>
              ) : null}
            </Button>

            <Button asChild variant="salon" className="hidden tracking-[0.16em] uppercase lg:inline-flex">
              <Link to="/agendamento">Agendar horário</Link>
            </Button>

            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-beige lg:hidden"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="flex w-4 flex-col gap-1.5">
                <span className={`h-px bg-ink transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
                <span className={`h-px bg-ink transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-beige px-5 py-5 lg:hidden">
            <nav className="flex flex-col gap-4">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className="font-display text-sm tracking-[0.16em] text-ink uppercase no-underline"
                >
                  {item.label}
                </NavLink>
              ))}
              <Button asChild variant="salon" className="uppercase">
                <Link to="/agendamento" onClick={() => setOpen(false)}>
                  Agendar horário
                </Link>
              </Button>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  )
}
