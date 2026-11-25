import { useEffect, useState } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => window.matchMedia(REDUCED_MOTION_QUERY).matches)
  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY)
    const followSetting = () => setPrefersReducedMotion(query.matches)
    query.addEventListener('change', followSetting)
    return () => query.removeEventListener('change', followSetting)
  }, [])
  return prefersReducedMotion
}

export function useIsOnScreen(elementRef, visibleShare = 0.35) {
  const [isOnScreen, setIsOnScreen] = useState(false)
  useEffect(() => {
    const element = elementRef.current
    if (!element) return undefined
    if (!('IntersectionObserver' in window)) {
      setIsOnScreen(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting), { threshold: visibleShare })
    observer.observe(element)
    return () => observer.disconnect()
  }, [elementRef, visibleShare])
  return isOnScreen
}
