import { useEffect, useState } from 'react'

const STORAGE_KEY = 'stargazing-favorites'
const id = (c) => `${Number(c.lat).toFixed(2)},${Number(c.lon).toFixed(2)}`

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [] } catch { return [] }
  })

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)), [favorites])

  const isFavorite = (c) => favorites.some((f) => id(f) === id(c))
  
  const toggleFavorite = (c) =>
    setFavorites((prev) =>
      prev.some((f) => id(f) === id(c))
        ? prev.filter((f) => id(f) !== id(c))
        : [...prev, { name: c.name, country: c.country, lat: Number(c.lat), lon: Number(c.lon) }]
    )

  return { favorites, isFavorite, toggleFavorite }
}
