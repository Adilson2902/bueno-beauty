import { Link } from 'react-router-dom'
import { combos, formatBRL, products, services } from '@/data'
import { useCart } from '@/cart'
import { CatalogCard } from '@/components/CatalogCard'
import { Coverflow } from '@/components/Coverflow'
import { BackgroundGradient } from '@/components/ui/background-gradient'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'

export function Servicos() {
  const { add } = useCart()

  return (
    <main>
      <section className="bg-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <BlurFade>
            <p className="font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">nossos</p>
            <h1 className="font-display text-5xl font-bold tracking-[0.04em] text-gold uppercase">serviços</h1>
          </BlurFade>
          <p className="mt-4 max-w-xl text-muted">
            Gire o carrossel, monte o carrinho e finalize no agendamento. Menu a partir de R$ 150,00.
          </p>
        </div>
      </section>
      <section className="bg-gradient-to-b from-white to-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <Coverflow
            items={services}
            getKey={(item) => item.id}
            ariaLabel="Carrossel de serviços"
            renderItem={(item, active) => <CatalogCard item={item} featured={active} />}
          />
        </div>
      </section>
      <section className="bg-cream">
        <div className="mx-auto max-w-[1410px] px-5 pb-16">
          <p className="text-center font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">
            leve para
          </p>
          <h2 className="text-center font-display text-[34px] font-bold tracking-[0.06em] text-gold uppercase">
            casa
          </h2>
          <Coverflow
            items={products}
            getKey={(item) => item.id}
            ariaLabel="Carrossel de produtos"
            renderItem={(item, active) => <CatalogCard item={item} featured={active} />}
          />
        </div>
      </section>
      <section className="grid md:grid-cols-2">
        {combos.map((combo) => (
          <article key={combo.name} className="combo-panel min-h-[380px]">
            <img src={combo.image} alt={combo.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/35" />
            <div className="relative flex min-h-[380px] flex-col justify-end p-10 text-white">
              <p className="font-display text-sm font-bold uppercase">{combo.kicker}</p>
              <h2 className="font-display text-4xl font-bold uppercase">{combo.name}</h2>
              <p className="mt-3 max-w-md text-sm">{combo.text}</p>
              <div className="mt-5 flex flex-wrap gap-3">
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
                <Button asChild variant="outline" className="rounded-full border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <Link to="/agendamento">Agendar</Link>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
