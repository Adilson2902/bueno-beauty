import { team } from '@/data'
import { BlurFade } from '@/components/ui/blur-fade'
import { FocusCards } from '@/components/ui/focus-cards'

export function Profissionais() {
  return (
    <main>
      <section className="bg-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <BlurFade>
            <p className="font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">nossos</p>
            <h1 className="font-display text-5xl font-bold tracking-[0.04em] text-gold uppercase">
              profissionais
            </h1>
            <p className="mt-4 max-w-lg text-muted">
              Conheça todos nossos experts que estão à sua disposição para cuidar do seu cabelo.
            </p>
          </BlurFade>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <FocusCards
            cards={team.map((person) => ({
              title: person.name,
              src: person.image,
              subtitle: person.role,
            }))}
          />
        </div>
      </section>
    </main>
  )
}
