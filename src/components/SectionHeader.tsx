import type { ReactNode } from 'react'

export interface SectionTag {
  label: string
  variant?: 'accent' | 'muted'
}

interface SectionHeaderProps {
  label: string
  title: string
  description?: string
  id?: string
  align?: 'left' | 'center'
  variant?: 'default' | 'inverse'
  tags?: SectionTag[]
  className?: string
}

interface SectionSubheaderProps {
  label?: string
  title: string
  description?: string
  action?: ReactNode
  className?: string
  variant?: 'default' | 'inverse'
}

function Eyebrow({
  label,
  inverse = false,
  centered = false,
}: {
  label: string
  inverse?: boolean
  centered?: boolean
}) {
  const pillClass = inverse
    ? 'border-accent-light/40 bg-white/10 text-white'
    : 'border-accent/20 bg-accent-muted/50 text-accent'

  const dotClass = inverse ? 'bg-accent-light' : 'bg-accent'
  const lineClass = inverse ? 'bg-inverse-foreground/20' : 'bg-border'

  if (centered) {
    return (
      <div className="reveal flex items-center justify-center gap-4">
        <span className={`hidden h-px w-10 sm:block ${lineClass}`} aria-hidden="true" />
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase ${pillClass}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
          {label}
        </span>
        <span className={`hidden h-px w-10 sm:block ${lineClass}`} aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className="reveal flex items-center gap-3">
      <span
        className={`h-8 w-0.5 rounded-full ${inverse ? 'bg-accent-light' : 'bg-gradient-to-b from-accent to-accent-light'}`}
        aria-hidden="true"
      />
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase ${pillClass}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
        {label}
      </span>
    </div>
  )
}

export function SectionSubheader({
  label,
  title,
  description,
  action,
  className = '',
  variant = 'default',
}: SectionSubheaderProps) {
  const isInverse = variant === 'inverse'
  const titleClass = isInverse ? 'text-inverse-foreground' : 'text-foreground'
  const descClass = isInverse ? 'text-inverse-foreground/90' : 'text-muted'
  const labelClass = isInverse ? 'text-accent-light' : 'text-accent'

  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        {label && (
          <p className={`type-eyebrow ${labelClass}`}>{label}</p>
        )}
        <h3
          className={`${label ? 'mt-2' : ''} text-xl font-semibold tracking-tight sm:text-2xl ${titleClass}`}
        >
          {title}
        </h3>
        {description && (
          <p className={`mt-2 text-sm leading-relaxed sm:text-base ${descClass}`}>
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  )
}

export default function SectionHeader({
  label,
  title,
  description,
  id,
  align = 'left',
  variant = 'default',
  tags,
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center'
  const isInverse = variant === 'inverse'

  const titleClass = isInverse
    ? 'text-white'
    : 'text-foreground'

  const descClass = isInverse
    ? 'text-inverse-foreground/90'
    : 'text-muted'

  return (
    <header
      className={`${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      <Eyebrow label={label} inverse={isInverse} centered={isCenter} />

      <h2
        id={id}
        className={`reveal reveal-delay-1 mt-5 text-balance text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl lg:leading-tight ${titleClass}`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`reveal reveal-delay-2 mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${descClass} ${isCenter ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}

      {tags && tags.length > 0 && (
        <div
          className={`reveal reveal-delay-3 mt-6 flex flex-wrap gap-3 ${isCenter ? 'justify-center' : ''}`}
        >
          {tags.map((tag) => (
            <Tag key={tag.label} tag={tag} inverse={isInverse} />
          ))}
        </div>
      )}
    </header>
  )
}

function Tag({ tag, inverse }: { tag: SectionTag; inverse: boolean }) {
  const isAccent = tag.variant !== 'muted'

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-lg border px-4 py-2 text-sm font-medium ${
        inverse
          ? 'border-white/10 bg-white/5 text-inverse-foreground'
          : 'border-border bg-elevated text-foreground shadow-sm'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isAccent
            ? inverse
              ? 'bg-accent-light'
              : 'bg-accent'
            : inverse
              ? 'bg-inverse-foreground/40'
              : 'bg-foreground/30'
        }`}
      />
      {tag.label}
    </span>
  )
}
