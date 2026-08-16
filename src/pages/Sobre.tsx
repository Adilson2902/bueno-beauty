import { Link } from 'react-router-dom'
import { aboutHighlights } from '@/data'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'
import { GlowingEffect } from '@/components/ui/glowing-effect'

export function Sobre() {
  return (
    <main>
      <section className="bg-cream">
        <div className="mx-auto max-w-[1410px] px-5 py-16">
          <BlurFade>
            <p className="font-display text-[20px] font-bold tracking-[0.08em] text-ink uppercase">Sobre A</p>
            <h1 className="mt-1 font-display text-5xl font-bold tracking-[0.04em] text-gold uppercase">
              bueno beauty
            </h1>
          </BlurFade>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1410px] items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <img
            src="/images/figma/about.png"
            alt="Atendimento no salão"
            className="h-[480px] w-full rounded-bl-[160px] object-cover"
          />
          <div>
            <p className="text-[16px] leading-relaxed text-muted">
              A Bueno Beauty é um salão de beleza e spa com hora marcada. O
              projeto une estética clássica — champagne, ouro e luz suave — com
              atendimento contemporâneo: diagnóstico de fio, protocolo sob medida
              e produtos profissionais.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              Aqui o corte não é só tesoura. É conversa, técnica e um resultado
              que conversa com a sua rotina. O mesmo vale para coloração,
              penteado, selagem e spa.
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
            <Button asChild variant="salon" className="mt-10 uppercase">
              <Link to="/agendamento">Agendar horário</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
