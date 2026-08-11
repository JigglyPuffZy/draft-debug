import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'
import { motion, type MotionProps } from 'framer-motion'
import { cn } from '../lib/utils'

type BaseProps = {
  children?: ReactNode
  variant?: 'primary' | 'surface'
  size?: 'sm' | 'md' | 'lg'
  className?: string
} & MotionProps

type ButtonProps = BaseProps & {
  as?: 'button'
} & ButtonHTMLAttributes<HTMLButtonElement>

type AnchorProps = BaseProps & {
  as: 'a'
} & AnchorHTMLAttributes<HTMLAnchorElement>

type AnimatedButtonProps = ButtonProps | AnchorProps

const variants = {
  primary: {
    base: 'bg-accent text-inverse-foreground border-accent/20 [--shine:rgba(255,255,255,0.55)]',
    ring: 'focus-visible:ring-accent/50',
  },
  surface: {
    base: 'bg-elevated text-foreground border-border [--shine:rgba(30,92,69,0.45)]',
    ring: 'focus-visible:ring-accent/40',
  },
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-base',
}

function ShineContent({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.span
        className="relative z-10 flex h-full w-full items-center justify-center gap-2 tracking-wide"
        style={{
          WebkitMaskImage:
            'linear-gradient(-75deg, white calc(var(--mask-x) + 20%), transparent calc(var(--mask-x) + 30%), white calc(var(--mask-x) + 100%))',
          maskImage:
            'linear-gradient(-75deg, white calc(var(--mask-x) + 20%), transparent calc(var(--mask-x) + 30%), white calc(var(--mask-x) + 100%))',
        }}
        initial={{ ['--mask-x' as string]: '100%' }}
        animate={{ ['--mask-x' as string]: '-100%' }}
        transition={{
          repeat: Infinity,
          duration: 1.2,
          ease: 'linear',
          repeatDelay: 1.4,
        }}
      >
        {children}
      </motion.span>

      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block rounded-md p-px"
        style={{
          background:
            'linear-gradient(-75deg, transparent 30%, var(--shine) 50%, transparent 70%)',
          backgroundSize: '200% 100%',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
        }}
        initial={{ backgroundPosition: '100% 0', opacity: 0 }}
        animate={{
          backgroundPosition: ['100% 0', '0% 0'],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: 'linear',
          repeatDelay: 1.4,
        }}
      />
    </>
  )
}

export default function AnimatedButton(props: AnimatedButtonProps) {
  const {
    children = 'Start a Project',
    className = '',
    variant = 'primary',
    size = 'md',
    ...rest
  } = props

  const sharedClassName = cn(
    'group relative inline-flex items-center justify-center overflow-hidden rounded-md border font-medium',
    'transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50',
    variants[variant].base,
    variants[variant].ring,
    sizes[size],
    className,
  )

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.97 },
    transition: {
      type: 'spring' as const,
      stiffness: 500,
      damping: 30,
      mass: 0.5,
    },
  }

  if (props.as === 'a') {
    const { as: _as, ...anchorRest } = rest as AnchorProps
    return (
      <motion.a
        {...anchorRest}
        {...motionProps}
        className={sharedClassName}
      >
        <ShineContent>{children}</ShineContent>
      </motion.a>
    )
  }

  const { as: _as, ...buttonRest } = rest as ButtonProps
  return (
    <motion.button
      type="button"
      {...buttonRest}
      {...motionProps}
      className={sharedClassName}
    >
      <ShineContent>{children}</ShineContent>
    </motion.button>
  )
}
