import { useContinuousTypewriter } from '../hooks/useContinuousTypewriter'

function TypeCursor({ className = 'bg-accent' }: { className?: string }) {
  return (
    <span
      className={`ml-px inline-block h-[1.05em] w-[2px] animate-[cursor-blink_1s_step-end_infinite] align-[-0.12em] ${className}`}
      aria-hidden="true"
    />
  )
}

const researchLines = [
  'The literature review now sets up the study more clearly.',
  'We tightened the methodology so the argument reads better.',
  'References were updated to match the required citation style.',
  'The abstract was revised for clarity and a stronger academic tone.',
  'Tables and figures were cleaned up for easier reading.',
  'The discussion now connects more clearly to the findings.',
]

const codeLines = [
  'const product = build()',
  '// websites · apps · systems',
  'await deploy(product)',
  '// responsive · scalable · secure',
  'export default product',
]

function CodeLine({ line }: { line: string }) {
  if (line.startsWith('//')) {
    return <p className="text-surface/45">{line}</p>
  }

  if (line.startsWith('await ')) {
    return (
      <p>
        <span className="text-surface/40">await</span>{' '}
        <span className="text-surface/80">deploy(</span>
        <span className="text-accent-light">product</span>
        <span className="text-surface/80">)</span>
      </p>
    )
  }

  if (line.startsWith('export ')) {
    return (
      <p>
        <span className="text-surface/40">export default</span>{' '}
        <span className="text-accent-light">product</span>
      </p>
    )
  }

  return (
    <p>
      <span className="text-surface/40">const</span>{' '}
      <span className="text-accent-light">product</span>{' '}
      <span className="text-surface/40">=</span>{' '}
      <span className="text-surface/80">build()</span>
    </p>
  )
}

export function ResearchDocumentTyping({ active }: { active: boolean }) {
  const { visibleLines, displayed, isTyping } = useContinuousTypewriter(
    researchLines,
    active,
    { charDelay: 52, linePause: 320, maxVisible: 3 },
  )

  if (!active) {
    return (
      <div
        className="mt-4 min-h-[92px] rounded-xl border border-border/30 bg-elevated/20 p-3"
        aria-hidden="true"
      >
        <div className="mb-3 h-2 w-20 rounded bg-border/40" />
        <div className="space-y-2 border-l-2 border-accent/10 pl-3">
          <div className="h-2 w-full rounded bg-border/35" />
          <div className="h-2 w-[88%] rounded bg-border/30" />
          <div className="h-2 w-[72%] rounded bg-border/25" />
        </div>
      </div>
    )
  }

  return (
    <div className="mt-4 min-h-[92px] overflow-hidden rounded-xl border border-accent/15 bg-gradient-to-br from-elevated via-elevated to-accent-muted/25 p-3 shadow-inner">
      <div className="mb-2 flex items-center justify-between border-b border-border/50 pb-2">
        <span className="type-eyebrow text-accent">Document draft</span>
        <span className="type-caption inline-flex items-center gap-1 text-muted">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Typing
        </span>
      </div>

      <div className="space-y-2 border-l-2 border-accent/30 pl-3">
        {visibleLines.map((line, index) => (
          <p
            key={`research-${index}-${line.slice(0, 12)}`}
            className="type-caption text-muted transition-opacity duration-300"
          >
            {line}
          </p>
        ))}

        {(isTyping || displayed) && (
          <p className="type-caption rounded-md bg-accent-muted/40 px-2 py-1 text-foreground/90">
            {displayed}
            <TypeCursor className="bg-accent" />
          </p>
        )}

        {!isTyping && !displayed && visibleLines.length === 0 && (
          <p className="type-caption text-muted/60">
            <TypeCursor className="bg-accent" />
          </p>
        )}
      </div>
    </div>
  )
}

export function CodeTypewriter({ active }: { active: boolean }) {
  const { visibleLines, displayed, isTyping } = useContinuousTypewriter(
    codeLines,
    active,
    { charDelay: 68, linePause: 280, maxVisible: 4 },
  )

  if (!active) {
    return (
      <div className="type-code mt-3 space-y-2" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <div key={index} className="flex gap-3">
            <span className="w-3 shrink-0 text-right text-surface/15">{index + 1}</span>
            <div
              className="h-2.5 rounded bg-white/10"
              style={{ width: `${72 - index * 12}%` }}
            />
          </div>
        ))}
      </div>
    )
  }

  const lineNumberOffset = visibleLines.length

  return (
    <div className="type-code mt-3">
      {visibleLines.map((line, index) => (
        <div key={`${line}-${index}`} className="flex gap-3">
          <span className="w-3 shrink-0 text-right text-surface/30">{index + 1}</span>
          <CodeLine line={line} />
        </div>
      ))}

      {(isTyping || displayed) && (
        <div className="flex gap-3">
          <span className="w-3 shrink-0 text-right text-accent-light/80">
            {lineNumberOffset + 1}
          </span>
          <p className="text-surface/80">
            {displayed}
            <TypeCursor className="bg-accent-light" />
          </p>
        </div>
      )}

      {!isTyping && !displayed && visibleLines.length === 0 && (
        <div className="flex gap-3">
          <span className="w-3 shrink-0 text-right text-accent-light/80">1</span>
          <p>
            <TypeCursor className="bg-accent-light" />
          </p>
        </div>
      )}
    </div>
  )
}
