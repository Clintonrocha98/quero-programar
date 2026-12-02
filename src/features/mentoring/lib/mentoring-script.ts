import type { ScriptBlock, SessionDuration, SessionScript } from '@/features/mentoring/data/mentoring-script'

export interface BlockWithRange {
  block: ScriptBlock
  start: number
  end: number
}

export function computeRanges(blocks: ScriptBlock[], duration: SessionDuration): BlockWithRange[] {
  let start = 0

  return blocks.map((block) => {
    const end = start + block.minutes[duration]
    const range = { block, start, end }
    start = end
    return range
  })
}

export function formatRange(start: number, end: number): string {
  return `${start}–${end}`
}

export function buildScriptText(script: SessionScript, duration: SessionDuration): string {
  const lines = computeRanges(script.blocks, duration).map(
    ({ block, start, end }) => `${formatRange(start, end)} min · ${block.title}`,
  )

  return [script.title, `Duração: ${duration} min`, '', ...lines].join('\n')
}
