import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Plus } from 'lucide-react'
import { InlineTextarea } from '@/features/resume/components/inline/inline-textarea'
import { ItemControls } from '@/features/resume/components/inline/item-controls'
import { useHoverMotion } from '@/hooks/use-hover-motion'

export interface BulletListProps {
  items: string[]
  onChange: (items: string[]) => void
  itemLabel: string
  placeholder?: string
  addText: string
  maxPerItem?: number
  minItems?: number
  maxItems?: number
}

function rangeMessage(min: number | undefined, max: number | undefined): string {
  if (min !== undefined && max !== undefined) return `Recomendado: entre ${min} e ${max} itens.`
  if (min !== undefined) return `Recomendado: no mínimo ${min} itens.`
  if (max !== undefined) return `Recomendado: no máximo ${max} itens.`

  return ''
}

export function BulletList({
  items,
  onChange,
  itemLabel,
  placeholder,
  addText,
  maxPerItem,
  minItems,
  maxItems,
}: BulletListProps) {
  const revealControls = useHoverMotion([{ target: '[data-reveal]', hover: { opacity: 1 }, rest: { opacity: 0 } }], {
    focusWithin: true,
    anyPointer: true,
  })
  const refs = useRef<(HTMLTextAreaElement | null)[]>([])
  const focusIndex = useRef<number | null>(null)

  useEffect(() => {
    if (focusIndex.current === null) return

    const index = focusIndex.current
    focusIndex.current = null

    requestAnimationFrame(() => {
      refs.current[index]?.focus()
    })
  }, [items])

  function updateItem(index: number, value: string) {
    onChange(items.map((item, position) => (position === index ? value : item)))
  }

  function removeItem(index: number) {
    onChange(items.filter((_, position) => position !== index))
  }

  function moveItem(index: number, direction: -1 | 1) {
    const target = index + direction
    if (target < 0 || target >= items.length) return

    const newItems = [...items]
    newItems.splice(target, 0, ...newItems.splice(index, 1))
    onChange(newItems)
  }

  function addItem() {
    focusIndex.current = items.length
    onChange([...items, ''])
  }

  function onItemKey(event: KeyboardEvent<HTMLTextAreaElement>, index: number) {
    if (event.key === 'Enter') {
      event.preventDefault()
      const newItems = [...items]
      newItems.splice(index + 1, 0, '')
      focusIndex.current = index + 1
      onChange(newItems)
      return
    }

    if (event.key === 'Backspace' && items[index] === '' && items.length > 1) {
      event.preventDefault()
      focusIndex.current = Math.max(0, index - 1)
      removeItem(index)
    }
  }

  const filledCount = items.filter((item) => item.trim() !== '').length
  const outOfRange =
    (minItems !== undefined && filledCount < minItems) || (maxItems !== undefined && filledCount > maxItems)

  return (
    <div>
      <ul>
        {items.map((item, index) => (
          <li key={index} className="group flex items-start gap-2" {...revealControls}>
            <span className="select-none text-[0.7em] leading-[1.9]">●</span>
            <InlineTextarea
              value={item}
              onChange={(value) => updateItem(index, value)}
              label={itemLabel}
              placeholder={placeholder}
              className="flex-1"
              suggestedMax={maxPerItem}
              onKeyDown={(event) => onItemKey(event, index)}
              inputRef={(element) => {
                refs.current[index] = element
              }}
            />
            <ItemControls
              onMoveUp={index > 0 ? () => moveItem(index, -1) : undefined}
              onMoveDown={index < items.length - 1 ? () => moveItem(index, 1) : undefined}
              onRemove={items.length > 1 ? () => removeItem(index) : undefined}
              itemLabel={itemLabel}
              className="opacity-0"
            />
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={addItem}
        className="inline-flex items-center gap-1 font-sans text-xs text-neutral-400 hover:text-neutral-700"
      >
        <Plus className="h-3 w-3" />
        {addText}
      </button>

      {outOfRange && <p className="font-sans text-[10px] text-amber-600">{rangeMessage(minItems, maxItems)}</p>}
    </div>
  )
}
