import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { salon, services } from '../data'

export function Footer() {
  return (
    <footer className="bg-[#111] text-white">
      <div className="mx-auto grid max-w-[1410px] gap-12 px-5 py-16 md:grid-cols-4">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Um salão de beleza e spa feito para quem quer cuidado certo no cabelo,
            na pele e no tempo.
          </p>
        </div>
        <div>
          <p className="font-display text-sm font-semibold">Empresa</p>
          <ul className="mt-4 flex flex-col gap-2 p-0 text-sm text-white/65">
            <li className="list-none">
              <Link to="/sobre" className="text-inherit no-underline hover:text-gold">
                Sobre Nós
              </Link>
            </li>
            <li className="list-none">
              <Link to="/servicos" className="text-inherit no-underline hover:text-gold">
                Serviços
              </Link>
            </li>
            <li className="list-none">
              <Link to="/profissionais" className="text-inherit no-underline hover:text-gold">
                Profissionais
              </Link>
            </li>
            <li className="list-none">
              <Link to="/contato" className="text-inherit no-underline hover:text-gold">
                Trabalhe Conosco
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm font-semibold">Serviços</p>
          <ul className="mt-4 flex flex-col gap-2 p-0 text-sm text-white/65">
            {services.slice(0, 4).map((service) => (
              <li key={service.id} className="list-none">
                <Link to="/servicos" className="text-inherit no-underline hover:text-gold">
                  {service.name}
                </Link>
              </li>
            ))}
            <li className="list-none">
              <Link to="/servicos" className="text-inherit no-underline hover:text-gold">
                Mais Serviços
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm font-semibold">Contato</p>
          <ul className="mt-4 flex flex-col gap-2 p-0 text-sm text-white/65">
            <li className="list-none">
              <Link to="/contato" className="text-inherit no-underline hover:text-gold">
                Fale Conosco
              </Link>
            </li>
            <li className="list-none">
              <Link to="/agendamento" className="text-inherit no-underline hover:text-gold">
                Agendar Horário
              </Link>
            </li>
            <li className="list-none">{salon.phone}</li>
            <li className="list-none">{salon.whatsappLabel}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1410px] flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:flex-row sm:justify-between">
          <span>Bueno Beauty © Todos Direitos Reservados</span>
          <span>Conheça nossos Termos de Uso e Política de Privacidade.</span>
          <span>Desenvolvido por Buenosites</span>
        </div>
      </div>
    </footer>
  )
}
