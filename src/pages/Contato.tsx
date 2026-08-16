import { useState, type FormEvent } from 'react'
import { salon } from '@/data'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export function Contato() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <main>
      <section className="bg-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <BlurFade>
            <p className="text-sm text-muted">Ficou com alguma dúvida?</p>
            <h1 className="mt-2 font-display text-5xl font-bold text-ink uppercase">Fale conosco</h1>
          </BlurFade>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1410px] gap-12 px-5 py-16 lg:grid-cols-2">
          <div>
            <p className="max-w-lg text-[16px] leading-relaxed text-muted">
              Não perca mais tempo e entre agora em contato com nossa equipe de
              especialistas. Teremos o maior prazer em ajudar você.
            </p>
            <div className="mt-8 flex flex-col gap-3 text-sm">
              <p className="m-0 rounded-2xl bg-cream px-4 py-3 text-ink">{salon.phone}</p>
              <p className="m-0 rounded-2xl bg-cream px-4 py-3 text-ink">{salon.whatsappLabel}</p>
              <p className="m-0 rounded-2xl bg-cream px-4 py-3 text-ink">{salon.email}</p>
            </div>
            <Button asChild variant="salon" className="mt-8 uppercase">
              <a href={`https://wa.me/${salon.whatsapp}`} target="_blank" rel="noreferrer">
                Abrir WhatsApp
              </a>
            </Button>
          </div>
          <form onSubmit={onSubmit} className="rounded-3xl bg-cream p-8 shadow-[0_18px_40px_rgba(49,49,49,0.06)]">
            <h2 className="font-display text-2xl font-bold text-ink">Formulário de Contato</h2>
            <Input required name="nome" placeholder="Nome completo" className="mt-6 h-14 rounded-2xl border-0 bg-white" />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Input required name="whatsapp" placeholder="Celular/Whatsapp" className="h-14 rounded-2xl border-0 bg-white" />
              <Input required type="email" name="email" placeholder="E-mail" className="h-14 rounded-2xl border-0 bg-white" />
            </div>
            <Textarea required name="mensagem" placeholder="Mensagem" rows={5} className="mt-3 rounded-2xl border-0 bg-white" />
            <Button type="submit" variant="gold" className="mt-4 h-14 w-full">
              Enviar Mensagem »
            </Button>
            {sent ? <p className="mt-3 text-sm text-ink">Mensagem enviada. Respondemos em horário comercial.</p> : null}
          </form>
        </div>
      </section>
    </main>
  )
}
