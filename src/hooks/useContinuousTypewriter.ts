import { useEffect, useState } from 'react'

type Options = {
  charDelay?: number
  linePause?: number
  startDelay?: number
  maxVisible?: number
}

export function useContinuousTypewriter(
  lines: string[],
  active: boolean,
  { charDelay = 26, linePause = 160, startDelay = 200, maxVisible = 4 }: Options = {},
) {
  const [visibleLines, setVisibleLines] = useState<string[]>([])
  const [displayed, setDisplayed] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (!active || lines.length === 0) {
      setVisibleLines([])
      setDisplayed('')
      setIsTyping(false)
      return
    }

    let cancelled = false
    let lineIndex = 0
    let charIndex = 0
    const queue: string[] = []
    let timeoutId = 0

    const schedule = (fn: () => void, delay: number) => {
      timeoutId = window.setTimeout(() => {
        if (!cancelled) fn()
      }, delay)
    }

    const pushLine = (line: string) => {
      queue.push(line)
      if (queue.length > maxVisible) queue.shift()
      setVisibleLines([...queue])
    }

    const typeChar = () => {
      const line = lines[lineIndex]
      if (!line) {
        lineIndex = 0
        schedule(typeChar, linePause)
        return
      }

      charIndex += 1
      setDisplayed(line.slice(0, charIndex))
      setIsTyping(true)

      if (charIndex < line.length) {
        schedule(typeChar, charDelay)
        return
      }

      pushLine(line)
      setDisplayed('')
      setIsTyping(false)
      charIndex = 0
      lineIndex = (lineIndex + 1) % lines.length
      schedule(typeChar, linePause)
    }

    schedule(typeChar, startDelay)

    return () => {
      cancelled = true
      window.clearTimeout(timeoutId)
    }
  }, [active, lines, charDelay, linePause, startDelay, maxVisible])

  return { visibleLines, displayed, isTyping }
}
