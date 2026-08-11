import { brand } from '../data/brand'
import { cn } from '../lib/utils'
import dndLogo from '../assets/logo/dnd-logo.png'
import dndLogoSource from '../assets/logo/dnd-logo-source.png'

type LogoVariant = 'navbar' | 'footer' | 'about'

interface LogoProps {
  variant?: LogoVariant
  className?: string
}

const sources: Record<LogoVariant, string> = {
  navbar: dndLogo,
  footer: dndLogo,
  about: dndLogoSource,
}

const sizes: Record<LogoVariant, string> = {
  navbar: 'h-7 w-auto sm:h-8 lg:h-9',
  footer: 'h-10 w-auto sm:h-11',
  about: 'h-32 w-full max-w-[16rem] object-contain sm:h-36 sm:max-w-xs',
}

export default function Logo({ variant = 'navbar', className }: LogoProps) {
  return (
    <img
      src={sources[variant]}
      alt={brand.fullName}
      className={cn(sizes[variant], className)}
      decoding="async"
    />
  )
}
