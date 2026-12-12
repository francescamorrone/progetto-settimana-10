import { useEffect, useState } from 'react'

export const useFetch = (url, token) => {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errore, setErrore] = useState(null)

  useEffect(() => {
    if (!url) return
    const controller = new AbortController()
    const load = async () => {
      setIsLoading(true)
      setErrore(null)
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        setData(await response.json())
      } catch (err) {
        if (err.name !== 'AbortError') setErrore(err.message)
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [url, token])

  return { data, isLoading, errore }
}
