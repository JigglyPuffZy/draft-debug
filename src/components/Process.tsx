import SectionHeader from './SectionHeader'
import ProcessFlowDiagram from './ProcessFlowDiagram'
import { IconArrowRight } from './Icons'

const processHighlights = [
  'Clear scope before work starts',
  'Regular check-ins and feedback',
  'Files ready to use at handoff',
] as const

export default function Process() {
  return (
    <section
      id="process"
      className="relative w-full overflow-hidden border-t border-white/15 bg-[#0b1210] text-inverse-foreground [color-scheme:dark]"
      aria-labelledby="process-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-accent-light/10 blur-[80px]"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding pb-8 sm:pb-10 lg:pb-12">
        <SectionHeader
          id="process-heading"
          label="Process"
          title="How we work"
          description="A clear path from first conversation to final delivery. Every project follows the same five stages so you always know what comes next."
          variant="inverse"
        />
      </div>

      <div className="relative w-full border-y border-white/15 bg-[#0d1311]/95">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/70 to-transparent"
          aria-hidden="true"
        />

        <div className="border-b border-white/12 px-5 py-5 sm:px-8 sm:py-6 lg:px-12 xl:px-16 2xl:px-20">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="type-label text-accent-light">Workflow</p>
              <p className="mt-1 text-sm text-inverse-foreground/80 sm:text-base">
                Five connected stages. Hover or tap a step to explore.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {processHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-full border border-white/18 bg-white/[0.06] px-3 py-1 text-xs font-medium text-inverse-foreground/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10 xl:px-16 2xl:px-20">
          <div className="mx-auto w-full max-w-[1600px]">
            <ProcessFlowDiagram />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/12 bg-[#0a100e] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7 lg:px-12 xl:px-16 2xl:px-20">
          <div className="mx-auto w-full max-w-[1600px] sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="text-sm font-semibold text-inverse-foreground">
                Ready to start at step one?
              </p>
              <p className="mt-1 text-sm text-inverse-foreground/75">
                Tell us about your project and we will map the right path forward.
              </p>
            </div>
            <a
              href="#contact"
              className="group mt-4 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent-light px-5 py-2.5 text-sm font-medium text-[#08110d] shadow-[0_0_24px_rgba(110,231,183,0.25)] transition-all hover:bg-accent hover:text-inverse-foreground sm:mt-0"
            >
              Start a conversation
              <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
