import { useLocation } from 'react-router-dom'
import { useMemo } from 'react'
import { NavItem } from '@/types/navigation'
import { navigationConfig } from '@/data/navigation'

interface ActiveMatch {
  activeItemId: string | null
  parentIds: string[]
}

export function useActiveRoute() {
  const location = useLocation()
  const pathname = location.pathname

  const { activeItemId, parentIds } = useMemo(() => {
    const findExactMatch = (items: NavItem[], currentParentPath: string[] = []): ActiveMatch | null => {
      for (const item of items) {
        if (item.href === pathname) {
          return { activeItemId: item.id, parentIds: currentParentPath }
        }

        if (item.children && item.children.length > 0) {
          const match = findExactMatch(item.children, [...currentParentPath, item.id])
          if (match) {
            return match
          }
        }
      }
      return null
    }

    const findPartialMatch = (items: NavItem[], currentParentPath: string[] = []): ActiveMatch | null => {
      for (const item of items) {
        if (item.children && item.children.length > 0) {
          const match = findPartialMatch(item.children, [...currentParentPath, item.id])
          if (match) {
            return match
          }
        }

        // The trailing "/" stops /tecnologias from matching /tecnologias-avancadas.
        if (item.href && item.href !== '/' && pathname.startsWith(item.href + '/')) {
          return { activeItemId: item.id, parentIds: currentParentPath }
        }
      }
      return null
    }

    return (
      findExactMatch(navigationConfig.items) ??
      findPartialMatch(navigationConfig.items) ?? { activeItemId: null, parentIds: [] }
    )
  }, [pathname])

  return {
    pathname,
    activeItemId,
    parentIds,
    isActive: (itemId: string) => itemId === activeItemId,
    isParentOfActive: (itemId: string) => parentIds.includes(itemId),
  }
}
