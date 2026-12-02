import { useState, type KeyboardEvent } from 'react'
import { DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core'
import { SortableContext, arrayMove, rectSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InlineTagsProps {
  tags: string[]
  onChange: (tags: string[]) => void
  label: string
  placeholder?: string
  sortable?: boolean
}

interface ChipProps {
  tag: string
  onRemove: () => void
}

const chipClasses =
  'inline-flex items-center gap-1 rounded border border-neutral-200 bg-neutral-100 px-1.5 text-[0.85em] leading-relaxed'

function RemoveChipButton({ tag, onRemove }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Remover ${tag}`}
      className="text-neutral-400 hover:text-neutral-700"
    >
      <X className="h-3 w-3" />
    </button>
  )
}

function FixedChip({ tag, onRemove }: ChipProps) {
  return (
    <span className={chipClasses}>
      {tag}
      <RemoveChipButton tag={tag} onRemove={onRemove} />
    </span>
  )
}

function SortableChip({ tag, onRemove }: ChipProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: tag })

  return (
    <span
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      className={cn(chipClasses, 'cursor-grab active:cursor-grabbing')}
    >
      {tag}
      <RemoveChipButton tag={tag} onRemove={onRemove} />
    </span>
  )
}

export function InlineTags({ tags, onChange, label, placeholder, sortable = false }: InlineTagsProps) {
  const [draft, setDraft] = useState('')

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor),
  )

  function addTag(value: string) {
    const handled = value.trim()
    setDraft('')

    if (handled === '') return
    if (tags.some((tag) => tag.toLowerCase() === handled.toLowerCase())) return

    onChange([...tags, handled])
  }

  function removeTag(tag: string) {
    onChange(tags.filter((item) => item !== tag))
  }

  function onKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault()
      addTag(draft)
      return
    }

    if (event.key === 'Backspace' && draft === '' && tags.length > 0) {
      onChange(tags.slice(0, -1))
    }
  }

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = tags.indexOf(String(active.id))
    const newIndex = tags.indexOf(String(over.id))
    if (oldIndex === -1 || newIndex === -1) return

    onChange(arrayMove(tags, oldIndex, newIndex))
  }

  const newTagField = (
    <input
      type="text"
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onKeyDown={onKey}
      aria-label={label}
      placeholder={placeholder}
      className="min-w-[6ch] rounded-sm border-0 bg-transparent px-0.5 [font:inherit] outline-none placeholder:italic placeholder:text-neutral-400 hover:bg-neutral-100 focus:bg-neutral-50 focus:outline-none focus:ring-1 focus:ring-neutral-300"
    />
  )

  if (!sortable) {
    return (
      <div className="flex flex-wrap items-center gap-1">
        {tags.map((tag) => (
          <FixedChip key={tag} tag={tag} onRemove={() => removeTag(tag)} />
        ))}
        {newTagField}
      </div>
    )
  }

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <SortableContext items={tags} strategy={rectSortingStrategy}>
        <div className="flex flex-wrap items-center gap-1">
          {tags.map((tag) => (
            <SortableChip key={tag} tag={tag} onRemove={() => removeTag(tag)} />
          ))}
          {newTagField}
        </div>
      </SortableContext>
    </DndContext>
  )
}
