import { Link } from 'react-router-dom'
import { useCart } from '@/cart'
import { formatBRL } from '@/data'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'

export function CartDrawer() {
  const { items, count, total, open, setOpen, setQty, remove, clear } = useCart()
  const services = items.filter((item) => item.kind === 'service')
  const products = items.filter((item) => item.kind === 'product')

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="z-[70] flex w-full flex-col gap-0 sm:max-w-[420px]">
        <SheetHeader className="px-1">
          <p className="font-display text-[12px] font-bold tracking-[0.2em] text-gold uppercase">Seu ritual</p>
          <SheetTitle className="font-display text-3xl font-bold text-ink">Carrinho</SheetTitle>
          <SheetDescription>
            {count === 0 ? 'Ainda vazio.' : `${count} ${count === 1 ? 'item' : 'itens'}`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-4">
          {items.length === 0 ? (
            <div className="rounded-3xl bg-cream p-6 text-sm leading-relaxed text-muted">
              Escolha os serviços para o seu horário. Os produtos podem ser retirados no salão.
            </div>
          ) : null}

          {services.length > 0 ? (
            <section>
              <p className="mb-3 font-display text-[12px] font-bold tracking-[0.16em] text-ink uppercase">Serviços</p>
              <ul className="flex flex-col gap-3 p-0">
                {services.map((item) => (
                  <CartRow key={item.id} item={item} onQty={setQty} onRemove={remove} />
                ))}
              </ul>
            </section>
          ) : null}

          {products.length > 0 ? (
            <section>
              <p className="mb-3 font-display text-[12px] font-bold tracking-[0.16em] text-ink uppercase">
                Para levar
              </p>
              <ul className="flex flex-col gap-3 p-0">
                {products.map((item) => (
                  <CartRow key={item.id} item={item} onQty={setQty} onRemove={remove} />
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <Separator />
        <SheetFooter className="px-1">
          <div className="flex items-end justify-between">
            <span className="text-sm text-muted">Total</span>
            <strong aria-live="polite" className="font-display text-3xl font-bold text-ink">{formatBRL(total)}</strong>
          </div>
          <Button asChild variant="salon" className="h-14 w-full tracking-[0.12em] uppercase">
            <Link to={items.length ? '/agendamento' : '/servicos'} onClick={() => setOpen(false)}>
              {items.length ? 'Finalizar no agendamento' : 'Explorar serviços'}
            </Link>
          </Button>
          {items.length > 0 ? (
            <Button type="button" variant="ghost" onClick={clear}>
              Esvaziar carrinho
            </Button>
          ) : null}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function CartRow({
  item,
  onQty,
  onRemove,
}: {
  item: { id: string; name: string; price: number; image: string; qty: number }
  onQty: (id: string, qty: number) => void
  onRemove: (id: string) => void
}) {
  return (
    <li className="list-none overflow-hidden rounded-2xl bg-cream shadow-[0_10px_24px_rgba(49,49,49,0.06)]">
      <div className="flex gap-3 p-3">
        <img src={item.image} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
        <div className="min-w-0 flex-1">
          <p className="break-words font-display text-[15px] font-bold text-ink">{item.name}</p>
          <p className="mt-0.5 text-sm text-ink">{item.qty} × {formatBRL(item.price)} · {formatBRL(item.qty * item.price)}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center rounded-full bg-white">
              <button type="button" className="qty-btn" aria-label={`Diminuir quantidade de ${item.name}`} disabled={item.qty === 1} onClick={() => onQty(item.id, item.qty - 1)}>
                −
              </button>
              <span className="min-w-6 text-center text-sm text-ink">{item.qty}</span>
              <button type="button" className="qty-btn" aria-label={`Aumentar quantidade de ${item.name}`} onClick={() => onQty(item.id, item.qty + 1)}>
                +
              </button>
            </div>
            <Button type="button" variant="ghost" size="xs" aria-label={`Remover ${item.name}`} onClick={() => onRemove(item.id)}>
              Remover
            </Button>
          </div>
        </div>
      </div>
    </li>
  )
}
