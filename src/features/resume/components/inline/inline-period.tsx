import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { MIN_YEAR, MONTHS_PT } from '@/features/resume/lib/resume-constants'

const MAX_YEAR = new Date().getFullYear() + 1

export interface InlinePeriodProps {
  startDate: string | null
  endDate: string | null
  current: boolean
  onChange: (values: { startDate: string | null; endDate: string | null; current: boolean }) => void
  currentLabel?: string
  shownText: string
  warning?: boolean
}

interface MonthYear {
  month: string
  year: string
}

function decompose(data: string | null): MonthYear {
  if (!data) return { month: '', year: '' }

  const [year, month] = data.split('-')
  return { month: month ?? '', year: year ?? '' }
}

function compose(month: string, year: string): string | null {
  if (month === '' || year === '') return null

  return `${year}-${month.padStart(2, '0')}`
}

const selectPopoverClasses =
  'rounded border border-neutral-300 bg-white px-1 py-0.5 text-sm text-neutral-800 disabled:cursor-not-allowed disabled:opacity-50'

export function InlinePeriod({
  startDate,
  endDate,
  current,
  onChange,
  currentLabel,
  shownText,
  warning = false,
}: InlinePeriodProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  const [startMonth, setStartMonth] = useState('')
  const [startYear, setStartYear] = useState('')
  const [endMonth, setEndMonth] = useState('')
  const [endYear, setEndYear] = useState('')
  const [localCurrent, setLocalCurrent] = useState(current)

  function openPopover() {
    const start = decompose(startDate)
    const end = decompose(endDate)

    setStartMonth(start.month)
    setStartYear(start.year)
    setEndMonth(end.month)
    setEndYear(end.year)
    setLocalCurrent(current)
    setOpen(true)
  }

  const applyAndClose = useCallback(() => {
    onChange({
      startDate: compose(startMonth, startYear),
      endDate: localCurrent ? null : compose(endMonth, endYear),
      current: localCurrent,
    })
    setOpen(false)
  }, [startMonth, startYear, endMonth, endYear, localCurrent, onChange])

  useEffect(() => {
    if (!open) return

    function onClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        applyAndClose()
      }
    }

    function onKeyPress(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        applyAndClose()
      }
    }

    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onKeyPress)

    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onKeyPress)
    }
  }, [open, applyAndClose])

  const years: string[] = []
  for (let year = MAX_YEAR; year >= MIN_YEAR; year--) {
    years.push(String(year))
  }

  return (
    <span ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => {
          if (!open) openPopover()
        }}
        aria-haspopup="true"
        aria-expanded={open}
        className={cn(
          '[font:inherit] rounded-sm border-0 bg-transparent px-0.5 outline-none hover:bg-neutral-100 focus:bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-neutral-300',
          !shownText && 'italic text-neutral-400',
          warning && 'underline decoration-amber-500 decoration-wavy underline-offset-4',
        )}
      >
        {shownText || 'Período'}
      </button>

      {open && (
        <div className="absolute z-20 mt-1 w-64 rounded-md border border-neutral-200 bg-white p-3 font-sans text-sm text-neutral-800 shadow-lg">
          <div className="mb-2">
            <p className="mb-1 text-xs font-medium text-neutral-500">Início</p>
            <div className="flex gap-1">
              <select
                value={startMonth}
                onChange={(event) => setStartMonth(event.target.value)}
                aria-label="Mês de início"
                className={selectPopoverClasses}
              >
                <option value="">Mês</option>
                {MONTHS_PT.map((name, index) => (
                  <option key={name} value={String(index + 1).padStart(2, '0')}>
                    {name}
                  </option>
                ))}
              </select>
              <select
                value={startYear}
                onChange={(event) => setStartYear(event.target.value)}
                aria-label="Ano de início"
                className={selectPopoverClasses}
              >
                <option value="">Ano</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-3">
            <p className="mb-1 text-xs font-medium text-neutral-500">Término</p>
            <div className="flex gap-1">
              <select
                value={endMonth}
                onChange={(event) => setEndMonth(event.target.value)}
                disabled={localCurrent}
                aria-label="Mês de término"
                className={selectPopoverClasses}
              >
                <option value="">Mês</option>
                {MONTHS_PT.map((name, index) => (
                  <option key={name} value={String(index + 1).padStart(2, '0')}>
                    {name}
                  </option>
                ))}
              </select>
              <select
                value={endYear}
                onChange={(event) => setEndYear(event.target.value)}
                disabled={localCurrent}
                aria-label="Ano de término"
                className={selectPopoverClasses}
              >
                <option value="">Ano</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="mb-3 flex items-center gap-2 text-xs text-neutral-600">
            <input type="checkbox" checked={localCurrent} onChange={(event) => setLocalCurrent(event.target.checked)} />
            {currentLabel ?? 'Atual'}
          </label>

          <button type="button" onClick={applyAndClose} className="rounded bg-neutral-900 px-3 py-1 text-white">
            Aplicar
          </button>
        </div>
      )}
    </span>
  )
}
