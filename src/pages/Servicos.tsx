import { useState } from 'react'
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
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState('featured')
  const normalize = (text: string) => text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const matches = services.filter(item =>
    normalize(item.name + ' ' + item.description).includes(normalize(query)),
  )
  if (order === 'lowest') matches.sort((a, b) => a.price - b.price)
  if (order === 'highest') matches.sort((a, b) => b.price - a.price)
  const filtered = Boolean(query.trim()) || order !== 'featured'

  return (
    <main>
      <section className="bg-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <BlurFade>
            <p className="font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">nossos</p>
            <h1 className="font-display text-5xl font-bold tracking-[0.04em] text-gold uppercase">serviços</h1>
          </BlurFade>
          <p className="mt-4 max-w-xl text-muted">
            Encontre seu serviço, adicione ao carrinho e escolha o horário no agendamento.
          </p>
        </div>
      </section>
      <section className="bg-gradient-to-b from-white to-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <div className="mb-6 flex flex-wrap items-end gap-4 text-ink">
            <label className="grid min-w-0 flex-1 basis-64 gap-2 font-display font-semibold">
              Buscar um serviço
              <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                className="min-w-0 rounded-xl border border-ink/40 bg-white px-4 py-3 font-normal focus-visible:outline-2"
                placeholder="Nome ou descrição" />
            </label>
            <label className="grid max-w-full gap-2 font-display font-semibold">
              Ordenação
              <select value={order} onChange={event => setOrder(event.target.value)}
                className="rounded-xl border border-ink/40 bg-white px-4 py-3 font-normal focus-visible:outline-2">
                <option value="featured">Destaques</option>
                <option value="lowest">Menor preço</option>
                <option value="highest">Maior preço</option>
              </select>
            </label>
            {filtered && <button type="button" className="min-h-12 underline underline-offset-4"
              onClick={() => { setQuery(''); setOrder('featured') }}>Limpar filtros</button>}
          </div>
          <p role="status" className="mb-5 text-sm text-muted">
            {matches.length === 0 ? 'Nenhum serviço encontrado. Tente outro termo.'
              : matches.length === 1 ? '1 serviço' : `${matches.length} serviços`}
          </p>
          {filtered ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {matches.map(item => <CatalogCard key={item.id} item={item} />)}
            </div>
          ) : <Coverflow
            items={services}
            getKey={(item) => item.id}
            ariaLabel="Carrossel de serviços"
            renderItem={(item, active) => <CatalogCard item={item} featured={active} />}
          />}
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
