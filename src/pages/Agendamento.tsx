import { useState, type FormEvent } from 'react'
import { formatBRL, services, slots, team } from '@/data'
import { useCart } from '@/cart'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type Status = 'idle' | 'ok'

export function Agendamento() {
  const [status, setStatus] = useState<Status>('idle')
  const [summary, setSummary] = useState('')
  const { items, total, clear } = useCart()
  const cartServices = items.filter((item) => item.kind === 'service')
  const cartProducts = items.filter((item) => item.kind === 'product')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('nome') ?? '')
    const service =
      cartServices.length > 0
        ? cartServices.map((item) => `${item.qty}× ${item.name}`).join(', ')
        : String(data.get('servico') ?? '')
    const extras =
      cartProducts.length > 0
        ? ` Produtos: ${cartProducts.map((item) => `${item.qty}× ${item.name}`).join(', ')}.`
        : ''
    const date = String(data.get('data') ?? '')
    const time = String(data.get('horario') ?? '')
    setSummary(`${name}, ${service} em ${date} às ${time}.${extras}`)
    setStatus('ok')
    clear()
    event.currentTarget.reset()
  }

  return (
    <main>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-[0.7rem] tracking-[0.32em] text-gold-deep uppercase">Agenda</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight text-ink">
            Reserve o seu horário.
          </h1>
          <p className="mt-4 max-w-xl text-muted">
            Envie o pedido. A recepção confirma por WhatsApp em horário comercial.
          </p>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <form onSubmit={onSubmit} className="grid gap-5">
            <Label className="grid gap-2 text-[0.7rem] tracking-[0.18em] text-muted uppercase">
              Nome completo
              <Input required name="nome" className="h-12 rounded-2xl text-base font-normal tracking-normal normal-case" />
            </Label>
            <div className="grid gap-5 sm:grid-cols-2">
              <Label className="grid gap-2 text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                WhatsApp
                <Input
                  required
                  name="whatsapp"
                  placeholder="(11) 90000-0000"
                  className="h-12 rounded-2xl text-base font-normal tracking-normal normal-case"
                />
              </Label>
              <Label className="grid gap-2 text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                E-mail
                <Input
                  required
                  type="email"
                  name="email"
                  className="h-12 rounded-2xl text-base font-normal tracking-normal normal-case"
                />
              </Label>
            </div>
            {items.length > 0 ? (
              <div className="rounded-3xl bg-cream p-5">
                <p className="text-[0.7rem] tracking-[0.18em] text-muted uppercase">Do carrinho</p>
                <ul className="mt-3 flex flex-col gap-2 p-0 text-sm text-ink">
                  {items.map((item) => (
                    <li key={item.id} className="flex list-none justify-between gap-3">
                      <span>
                        {item.qty}× {item.name}
                      </span>
                      <span className="text-gold">{formatBRL(item.price * item.qty)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-display text-xl font-bold text-ink">{formatBRL(total)}</p>
              </div>
            ) : null}
            {cartServices.length === 0 ? (
              <label className="grid gap-2 text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                Serviço
                <select
                  required
                  name="servico"
                  defaultValue=""
                  className="rounded-2xl border border-beige bg-white px-4 py-3 text-base tracking-normal text-ink normal-case"
                >
                  <option value="" disabled>
                    Escolha um serviço
                  </option>
                  {services.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <label className="grid gap-2 text-[0.7rem] tracking-[0.18em] text-muted uppercase">
              Profissional
              <select
                name="profissional"
                defaultValue="Sem preferência"
                className="rounded-2xl border border-beige bg-white px-4 py-3 text-base tracking-normal text-ink normal-case"
              >
                <option>Sem preferência</option>
                {team.map((person, index) => (
                  <option key={`${person.name}-${index}`}>{person.name}</option>
                ))}
              </select>
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                Data
                <input
                  required
                  type="date"
                  name="data"
                  className="rounded-2xl border border-beige bg-white px-4 py-3 text-base tracking-normal text-ink normal-case"
                />
              </label>
              <label className="grid gap-2 text-[0.7rem] tracking-[0.18em] text-muted uppercase">
                Horário
                <select
                  required
                  name="horario"
                  defaultValue=""
                  className="rounded-2xl border border-beige bg-white px-4 py-3 text-base tracking-normal text-ink normal-case"
                >
                  <option value="" disabled>
                    Escolha
                  </option>
                  {slots.map((slot) => (
                    <option key={slot}>{slot}</option>
                  ))}
                </select>
              </label>
            </div>
            <Label className="grid gap-2 text-[0.7rem] tracking-[0.18em] text-muted uppercase">
              Observações
              <Textarea name="obs" rows={4} className="rounded-2xl text-base font-normal tracking-normal normal-case" />
            </Label>
            <Button type="submit" variant="salon" className="h-12 tracking-[0.24em] uppercase">
              Enviar pedido de agenda
            </Button>
            {status === 'ok' ? (
              <p className="rounded-2xl border border-gold/40 bg-cream px-4 py-3 text-sm text-ink">
                Pedido recebido. {summary} Vamos confirmar pelo WhatsApp.
              </p>
            ) : null}
          </form>

          <aside>
            <img
              src="/images/products.jpg"
              alt="Produtos do salão"
              className="h-64 w-full rounded-t-3xl object-cover"
            />
            <div className="rounded-b-3xl bg-cream p-8 shadow-[0_18px_40px_rgba(49,49,49,0.06)]">
              <h2 className="font-display text-3xl text-ink">Como funciona</h2>
              <ol className="mt-5 flex list-decimal flex-col gap-3 pl-4 text-sm leading-relaxed text-muted">
                <li>Você monta o carrinho com serviços e produtos.</li>
                <li>A recepção confirma disponibilidade.</li>
                <li>No dia, chegue 10 minutos antes. Os produtos saem com você.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
