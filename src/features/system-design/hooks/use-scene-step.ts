import { useSearchParams } from 'react-router-dom'

function readIndex(params: URLSearchParams, total: number): number {
  const read = Number(params.get('passo'))
  return Number.isInteger(read) && read >= 1 && read <= total ? read - 1 : 0
}

/** The step is in the URL (`?passo=N`, starts at 1). This opens the scene on a fixed frame. */
export function useSceneStep(total: number) {
  const [params, setParams] = useSearchParams()
  const index = readIndex(params, total)

  // Read window.location, not `params` or the updater argument. Both come from the last render,
  // so two fast arrow keys before the re-render would count as one.
  const changeStep = (compute: (current: number) => number) => {
    const nextParams = new URLSearchParams(window.location.search)
    const newIndex = Math.min(Math.max(compute(readIndex(nextParams, total)), 0), total - 1)

    if (newIndex === 0) {
      nextParams.delete('passo')
    } else {
      nextParams.set('passo', String(newIndex + 1))
    }

    setParams(nextParams, { replace: true, preventScrollReset: true })
  }

  return {
    index,
    goTo: (newIndex: number) => changeStep(() => newIndex),
    goForward: () => changeStep((current) => current + 1),
    goBack: () => changeStep((current) => current - 1),
  }
}
