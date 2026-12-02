import { isSystemDesignTopic, type SystemDesignTopicSlug } from '@/data/system-design'

const STORAGE_KEY = 'qp:system-design-lidos:v1'

const listeners = new Set<() => void>()
let readSlugs = loadReadTopics()

function loadReadTopics(): ReadonlySet<SystemDesignTopicSlug> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')

    if (!Array.isArray(saved)) return new Set()

    return new Set(
      saved.filter((slug): slug is SystemDesignTopicSlug => typeof slug === 'string' && isSystemDesignTopic(slug)),
    )
  } catch {
    return new Set()
  }
}

export function readTopics(): ReadonlySet<SystemDesignTopicSlug> {
  return readSlugs
}

export function subscribeReadTopics(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function markTopicRead(slug: SystemDesignTopicSlug): void {
  if (readSlugs.has(slug)) return

  readSlugs = new Set([...readSlugs, slug])
  listeners.forEach((listener) => listener())

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...readSlugs]))
  } catch {
    return
  }
}
