import { Link } from 'react-router-dom'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  const word = inverted ? 'text-white' : 'text-ink'
  return (
    <Link to="/" className="flex items-center gap-2 no-underline">
      <span className={`font-display text-[15px] font-semibold tracking-[0.32em] uppercase ${word}`}>
        Bueno
      </span>
      <img
        src="/images/figma/logo-mark.svg"
        alt=""
        className={`h-[56px] w-[36px] object-contain ${inverted ? 'brightness-0 invert' : ''}`}
      />
      <span className="font-display text-[15px] font-semibold tracking-[0.32em] text-gold uppercase">
        Beauty
      </span>
    </Link>
  )
}
