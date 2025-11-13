"use client"

import { useEffect, useState } from "react"

/**
 * Hook para detectar cambios de tamaño de pantalla
 * @param {string} query - Media query string (e.g., '(max-width: 768px)')
 * @returns {boolean} - Indica si la media query coincide
 */
export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(query)
    const handler = (e) => setMatches(e.matches)

    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [query])

  return matches
}
