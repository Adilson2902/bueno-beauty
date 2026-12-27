import { CardBody, CardContainer, CardItem } from '@/components/ui/3d-card'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { ShineBorder } from '@/components/ui/shine-border'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { useCart } from '@/cart'
import { formatBRL, type CatalogItem } from '@/data'

export function CatalogCard({ item, featured = false }: { item: CatalogItem; featured?: boolean }) {
  const { add, has } = useCart()
  const inCart = has(item.id)

  return (
    <CardContainer containerClassName="w-full py-0" className="w-full">
      <CardBody className="h-auto w-full">
        <MagicCard
          gradientFrom="#c8a180"
          gradientTo="#ece4db"
          gradientColor="#fbf5f0"
          className="overflow-hidden rounded-[28px] bg-white"
        >
          {featured ? <ShineBorder shineColor={['#c8a180', '#d9b79a', '#ffffff']} borderWidth={1} /> : null}
          <CardItem translateZ={40} className="w-full">
            <div className="card-3d-media">
              <img src={item.image} alt="" loading="lazy" />
              {item.tag ? (
                <Badge className="absolute top-3.5 left-3.5 rounded-full bg-white/90 text-[11px] tracking-[0.12em] text-ink uppercase">
                  {item.tag}
                </Badge>
              ) : null}
            </div>
          </CardItem>
          <CardItem translateZ={24} className="w-full px-[22px] pt-5 pb-5">
            <p className="card-3d-kind">{item.kind === 'service' ? 'Serviço' : 'Para levar'}</p>
            <h3 className="mt-1.5 font-display text-[22px] font-bold text-ink">{item.name}</h3>
            <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">{item.description}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <strong className="font-display text-[20px] text-gold">{formatBRL(item.price)}</strong>
              <ShimmerButton
                type="button"
                aria-label={`Adicionar ${item.name} ao carrinho`}
                background={inCart ? '#c8a180' : '#313131'}
                className="px-4 py-2.5 font-display text-[12px] font-semibold"
                onClick={(event) => {
                  event.stopPropagation()
                  add(item)
                }}
              >
                {inCart ? 'No carrinho +' : 'Adicionar'}
              </ShimmerButton>
            </div>
          </CardItem>
        </MagicCard>
      </CardBody>
    </CardContainer>
  )
}
