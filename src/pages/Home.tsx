import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  aboutHighlights,
  combos,
  formatBRL,
  products,
  salon,
  services,
  team,
  testimonials,
} from '@/data'
import { useCart } from '@/cart'
import { CatalogCard } from '@/components/CatalogCard'
import { Coverflow } from '@/components/Coverflow'
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text'
import { BackgroundGradient } from '@/components/ui/background-gradient'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'
import { FlipWords } from '@/components/ui/flip-words'
import { FocusCards } from '@/components/ui/focus-cards'
import { GlowingEffect } from '@/components/ui/glowing-effect'
import { HoverBorderGradient } from '@/components/ui/hover-border-gradient'
import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards'
import { Input } from '@/components/ui/input'
import { Marquee } from '@/components/ui/marquee'
import { Spotlight } from '@/components/ui/spotlight'
import { Textarea } from '@/components/ui/textarea'

export function Home() {
  const [newsOk, setNewsOk] = useState(false)
  const [contactOk, setContactOk] = useState(false)
  const { add } = useCart()

  function onNews(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNewsOk(true)
    event.currentTarget.reset()
  }

  function onContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setContactOk(true)
    event.currentTarget.reset()
  }

  return (
    <main>
      <section className="hero-gradient relative overflow-hidden">
        <Spotlight className="-top-20 left-0 md:-top-10 md:left-40" fill="#fff8f1" />
        <div className="mx-auto grid min-h-[560px] max-w-[1410px] items-center lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-[420px] lg:min-h-[560px]">
            <img
              src="/images/figma/hero.png"
              alt="Modelo Bueno Beauty"
              className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
            />
          </div>
          <div className="relative z-10 px-6 py-16 text-white lg:px-16">
            <h1 className="font-display text-[1.85rem] font-bold tracking-[0.04em] uppercase sm:text-5xl">
              seus cabelos precisam
              <br />
              dos cuidados{' '}
              <FlipWords
                words={['certos.', 'vivos.', 'seus.']}
                className="px-0 text-white"
                duration={2600}
              />
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#fbf5f0]">
              Agende seu horário e permita-se viver a experiência de ter fios
              saudáveis, brilhantes e cheios de vida.
            </p>
            <Link to="/sobre" className="mt-8 inline-block no-underline">
              <HoverBorderGradient
                as="div"
                containerClassName="rounded-full"
                className="border-none bg-ink-soft px-7 py-3 font-display text-[15px] font-semibold text-white"
              >
                Saiba Mais »
              </HoverBorderGradient>
            </Link>
          </div>
        </div>
        <div className="h-[5px] bg-[#cecece]">
          <div className="h-full w-[68%] bg-[#202020]" />
        </div>
      </section>

      <Marquee pauseOnHover className="border-b border-beige bg-cream [--duration:36s] [--gap:2.5rem]">
        {services.map((item) => (
          <span key={item.id} className="font-display text-[12px] tracking-[0.22em] text-ink uppercase">
            {item.name}
          </span>
        ))}
      </Marquee>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1410px] items-center gap-10 px-5 py-20 lg:grid-cols-[1fr_1.05fr]">
          <BlurFade>
            <AnimatedShinyText className="mx-0 max-w-none font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">
              Sobre A
            </AnimatedShinyText>
            <h2 className="mt-1 font-display text-[34px] font-bold tracking-[0.06em] text-gold uppercase">
              bueno beauty
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted">
              Um salão de beleza e spa com hora marcada, diagnóstico de fio e um
              ritual completo — da lavada especial à finalização. Cada cadeira é
              reservada para o seu tempo.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {aboutHighlights.map((item) => (
                <article key={item.title} className="relative flex gap-4 rounded-2xl p-3">
                  <GlowingEffect spread={28} glow disabled={false} proximity={48} inactiveZone={0.2} borderWidth={1} />
                  <img src={item.icon} alt="" className="size-[46px] shrink-0 object-contain" />
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </BlurFade>
          <BlurFade delay={0.12}>
            <img
              src="/images/figma/about.png"
              alt="Atendimento no salão Bueno Beauty"
              className="h-[520px] w-full rounded-bl-[180px] object-cover shadow-[0_30px_60px_rgba(49,49,49,0.16)]"
            />
          </BlurFade>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-b from-white to-cream">
        <div className="relative mx-auto max-w-[1410px] px-5 py-16">
          <p className="text-center font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">
            nossos
          </p>
          <h2 className="text-center font-display text-[34px] font-bold tracking-[0.06em] text-gold uppercase">
            serviços
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-sm text-muted">
            Arraste o carrossel, escolha o ritual e coloque no carrinho.
          </p>
          <Coverflow
            items={services}
            getKey={(item) => item.id}
            ariaLabel="Carrossel de serviços"
            renderItem={(item, active) => <CatalogCard item={item} featured={active} />}
          />
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        {combos.map((combo) => (
          <article key={combo.name} className="combo-panel">
            <img src={combo.image} alt={combo.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
            <div className="relative flex h-full min-h-[420px] flex-col justify-end p-10 text-white md:p-14">
              <p className="font-display text-sm font-bold tracking-[0.12em] uppercase">{combo.kicker}</p>
              <h2 className="mt-1 font-display text-4xl font-bold tracking-[0.06em] uppercase">{combo.name}</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90">{combo.text}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 pr-2">
                <BackgroundGradient containerClassName="rounded-full" className="rounded-full bg-white">
                  <button
                    type="button"
                    className="rounded-full bg-white px-5 py-2.5 font-display text-[13px] font-semibold text-ink"
                    onClick={() =>
                      add({
                        id: combo.id,
                        name: combo.name,
                        price: combo.price,
                        image: combo.image,
                        kind: combo.kind,
                      })
                    }
                  >
                    Adicionar · {formatBRL(combo.price)}
                  </button>
                </BackgroundGradient>
                <Button asChild variant="outline" className="rounded-full border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <Link to="/servicos">Mais Informações »</Link>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <p className="text-center font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">
            leve para
          </p>
          <h2 className="text-center font-display text-[34px] font-bold tracking-[0.06em] text-gold uppercase">
            casa
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-sm text-muted">
            Monte o carrinho com o home care. Você retira no salão no dia do horário.
          </p>
          <Coverflow
            items={products}
            getKey={(item) => item.id}
            ariaLabel="Carrossel de produtos"
            renderItem={(item, active) => <CatalogCard item={item} featured={active} />}
          />
        </div>
      </section>

      <section className="hero-gradient py-16">
        <div className="mx-auto max-w-[720px] px-5 text-center text-white">
          <p className="font-display text-[20px] font-bold tracking-[0.08em] uppercase">Assine nossa</p>
          <h2 className="font-display text-[34px] font-bold tracking-[0.04em] uppercase">Newsletter</h2>
          <p className="mt-3 text-sm text-[#fbf5f0]">
            Cadastre-se para receber gratuitamente nossas promoções diretamente em seu e-mail.
          </p>
          <form onSubmit={onNews} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Input
              required
              type="email"
              name="email"
              placeholder="Informe seu e-mail"
              className="h-14 flex-1 rounded-2xl border-0 bg-white text-ink"
            />
            <Button type="submit" variant="salon" className="h-14 px-6">
              Assinar Newsletter »
            </Button>
          </form>
          {newsOk ? <p className="mt-4 text-sm">Inscrição recebida. Obrigada!</p> : null}
        </div>
      </section>

      <section id="profissionais" className="bg-white">
        <div className="mx-auto grid max-w-[1410px] items-center gap-10 px-5 py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <img
              src="/images/figma/noiva.png"
              alt=""
              className="mb-8 h-40 w-full rounded-3xl object-cover lg:hidden"
            />
            <p className="font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">nossos</p>
            <h2 className="font-display text-[34px] font-bold tracking-[0.04em] text-gold uppercase">
              profissionais
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Conheça todos nossos experts que estão à sua disposição para cuidar do seu cabelo.
            </p>
          </div>
          <FocusCards
            cards={team.map((person) => ({
              title: person.name,
              src: person.image,
              subtitle: person.role,
            }))}
          />
        </div>
      </section>

      <section className="overflow-hidden bg-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-20">
          <h2 className="font-display text-[32px] font-bold text-ink">Depoimentos</h2>
          <InfiniteMovingCards
            className="mt-10 max-w-none"
            speed="slow"
            items={testimonials.map((item) => ({
              quote: item.text,
              name: item.name,
              title: item.role,
            }))}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1410px] gap-12 px-5 py-20 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm text-muted">Ficou com alguma dúvida?</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-ink uppercase">Fale conosco</h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-muted">
              Não perca mais tempo e entre agora em contato com nossa equipe de
              especialistas. Teremos o maior prazer em ajudar você.
            </p>
            <div className="mt-8 flex flex-col gap-3 text-sm">
              <p className="m-0 rounded-2xl bg-cream px-4 py-3 text-ink">{salon.phone}</p>
              <p className="m-0 rounded-2xl bg-cream px-4 py-3 text-ink">{salon.whatsappLabel}</p>
              <p className="m-0 rounded-2xl bg-cream px-4 py-3 text-ink">{salon.email}</p>
            </div>
          </div>
          <form onSubmit={onContact} className="rounded-3xl bg-cream p-8 shadow-[0_18px_40px_rgba(49,49,49,0.06)]">
            <h3 className="font-display text-2xl font-bold text-ink">Formulário de Contato</h3>
            <Input required name="nome" placeholder="Nome completo" className="mt-6 h-14 rounded-2xl border-0 bg-white" />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Input required name="whatsapp" placeholder="Celular/Whatsapp" className="h-14 rounded-2xl border-0 bg-white" />
              <Input required type="email" name="email" placeholder="E-mail" className="h-14 rounded-2xl border-0 bg-white" />
            </div>
            <Textarea required name="mensagem" placeholder="Mensagem" rows={4} className="mt-3 rounded-2xl border-0 bg-white" />
            <Button type="submit" variant="gold" className="mt-4 h-14 w-full">
              Enviar Mensagem »
            </Button>
            {contactOk ? (
              <p className="mt-3 text-sm text-ink">Mensagem enviada. Respondemos em horário comercial.</p>
            ) : null}
          </form>
        </div>
      </section>
    </main>
  )
}
