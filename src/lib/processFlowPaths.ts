export type Box = {
  x: number
  y: number
  width: number
  height: number
}

export type Point = {
  x: number
  y: number
}

export type ProcessFlowPaths = {
  fullPath: string
  laneY: number
  tracks: { id: string; d: string }[]
}

const CORNER = 12

function centerY(box: Box): number {
  return box.y + box.height / 2
}

function line(x1: number, y1: number, x2: number, y2: number): string {
  return `M ${x1} ${y1} L ${x2} ${y2}`
}

function joinPaths(...paths: string[]): string {
  return paths.join(' ')
}

function sharedLaneY(boxes: Box[]): number {
  return boxes.reduce((sum, box) => sum + centerY(box), 0) / boxes.length
}

function exitUpRightEdge(box: Box, laneY: number): string {
  const right = box.x + box.width
  const bottom = box.y + box.height

  return joinPaths(
    line(right - CORNER, bottom, right, bottom - CORNER),
    line(right, bottom - CORNER, right, laneY),
  )
}

/**
 * Card 01: full loop starting at right-center, exit up right edge.
 * Cards 02–05: enter left-center, full loop around, same right-edge exit.
 * All inter-card moves use the same horizontal link in the gap.
 */
function traceAroundRect(box: Box, laneY: number, enterFromLeft = false): string {
  const { x, y, width: w, height: h } = box
  const right = x + w
  const bottom = y + h

  if (!enterFromLeft) {
    return joinPaths(
      line(right, laneY, right, y + CORNER),
      line(right, y + CORNER, right - CORNER, y),
      line(right - CORNER, y, x + CORNER, y),
      line(x + CORNER, y, x, y + CORNER),
      line(x, y + CORNER, x, bottom - CORNER),
      line(x, bottom - CORNER, x + CORNER, bottom),
      line(x + CORNER, bottom, right - CORNER, bottom),
      exitUpRightEdge(box, laneY),
    )
  }

  return joinPaths(
    line(x, laneY, x, y + CORNER),
    line(x, y + CORNER, x + CORNER, y),
    line(x + CORNER, y, right - CORNER, y),
    line(right - CORNER, y, right, y + CORNER),
    line(right, y + CORNER, right, bottom - CORNER),
    line(right, bottom - CORNER, right - CORNER, bottom),
    line(right - CORNER, bottom, x + CORNER, bottom),
    line(x + CORNER, bottom, x, bottom - CORNER),
    line(x, bottom - CORNER, x, laneY),
    line(x, laneY, x, bottom - CORNER),
    line(x, bottom - CORNER, x + CORNER, bottom),
    line(x + CORNER, bottom, right - CORNER, bottom),
    exitUpRightEdge(box, laneY),
  )
}

function linkAt(from: Box, to: Box, laneY: number): string {
  return line(from.x + from.width, laneY, to.x, laneY)
}

export function buildProcessFlowPaths(boxes: Box[]): ProcessFlowPaths | null {
  if (boxes.length < 5) return null

  const laneY = sharedLaneY(boxes)
  const tracks: { id: string; d: string }[] = []
  const pathParts: string[] = []

  boxes.forEach((box, index) => {
    const step = String(index + 1).padStart(2, '0')
    const trace = traceAroundRect(box, laneY, index > 0)
    tracks.push({ id: `trace-${step}`, d: trace })
    pathParts.push(trace)

    if (index < boxes.length - 1) {
      const link = linkAt(box, boxes[index + 1], laneY)
      const next = String(index + 2).padStart(2, '0')
      tracks.push({ id: `link-${step}-${next}`, d: link })
      pathParts.push(link)
    }
  })

  return {
    fullPath: joinPaths(...pathParts),
    laneY,
    tracks,
  }
}

export function getPointOnPath(
  pathEl: SVGPathElement | null,
  progress: number,
): Point {
  if (!pathEl) return { x: 0, y: 0 }
  const length = pathEl.getTotalLength()
  const point = pathEl.getPointAtLength(
    Math.min(Math.max(progress, 0), 1) * length,
  )
  return { x: point.x, y: point.y }
}

export type FlowPhase =
  | { kind: 'flow'; progress: number }
  | { kind: 'idle' }

const FLOW_DURATION = 26
const RESET_DURATION = 1
export const FLOW_CYCLE_DURATION = FLOW_DURATION + RESET_DURATION

export function getFlowPhase(elapsedSeconds: number): FlowPhase {
  const cycle = elapsedSeconds % FLOW_CYCLE_DURATION

  if (cycle < FLOW_DURATION) {
    return { kind: 'flow', progress: cycle / FLOW_DURATION }
  }

  return { kind: 'idle' }
}

export function getActiveSteps(phase: FlowPhase, count = PROCESS_STEP_COUNT): Set<number> {
  const active = new Set<number>()

  if (phase.kind === 'idle') return active

  const segment = phase.progress * count
  const lastIndex = count - 1
  const current = Math.min(Math.floor(segment), lastIndex)
  const local = segment - current

  active.add(current)
  if (local > 0.82 && current < lastIndex) {
    active.add(current + 1)
  }

  return active
}

export type StepState = 'completed' | 'active' | 'upcoming'

export const PROCESS_STEP_COUNT = 5

export function clampProcessStepIndex(
  index: number,
  count = PROCESS_STEP_COUNT,
): number {
  if (!Number.isFinite(index) || count <= 0) return 0
  return Math.min(Math.max(Math.trunc(index), 0), count - 1)
}

export function getCurrentStepIndex(
  phase: FlowPhase,
  count = PROCESS_STEP_COUNT,
): number {
  if (phase.kind === 'idle') return 0

  const lastIndex = count - 1
  if (phase.progress >= 1) return lastIndex

  return Math.min(Math.floor(phase.progress * count), lastIndex)
}

export function getStepStates(phase: FlowPhase, count = PROCESS_STEP_COUNT): StepState[] {
  if (phase.kind === 'idle') {
    return Array.from({ length: count }, () => 'upcoming' as const)
  }

  return getStepStatesForIndex(getCurrentStepIndex(phase, count), count)
}

export function getStepStatesForIndex(
  focusedIndex: number,
  count = PROCESS_STEP_COUNT,
): StepState[] {
  const current = clampProcessStepIndex(focusedIndex, count)

  return Array.from({ length: count }, (_, index) => {
    if (index < current) return 'completed'
    if (index === current) return 'active'
    return 'upcoming'
  })
}
