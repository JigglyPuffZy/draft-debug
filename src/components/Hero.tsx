import { IconArrowRight } from './Icons'
import AnimatedButton from './AnimatedButton'
import ViewWorkButton from './ViewWorkButton'
import HeroVisual from './HeroVisual'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 lg:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
      <div
        className="hero-gradient pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 right-0 h-[500px] w-[500px] rounded-full bg-glow blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-32 h-80 w-80 rounded-full bg-accent/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-narrow relative px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-xl lg:max-w-none">
            <h1
              id="hero-heading"
              className="reveal reveal-delay-1 text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Draft your work.{' '}
              <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                Debug the details.
              </span>
            </h1>

            <p className="reveal reveal-delay-2 mt-6 text-base leading-relaxed text-muted sm:text-lg sm:leading-8">
              A small studio for research support and development work. Papers,
              websites, and apps, done with care.
            </p>

            <div className="reveal reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <AnimatedButton as="a" href="#contact" variant="primary" size="lg">
                Start a Project
                <IconArrowRight className="h-4 w-4" />
              </AnimatedButton>
              <ViewWorkButton href="#portfolio" />
            </div>
          </div>

          <div className="reveal reveal-delay-2 w-full max-w-sm sm:max-w-md lg:ml-auto lg:max-w-lg xl:max-w-xl">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
