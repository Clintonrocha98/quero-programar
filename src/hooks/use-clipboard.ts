import { useState } from 'react'

export function useClipboard(timeoutMs = 2000) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(false)

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setError(false)
    } catch {
      setError(true)
      setCopied(false)
    }
    setTimeout(() => {
      setCopied(false)
      setError(false)
    }, timeoutMs)
  }

  return { copied, error, copy }
}
