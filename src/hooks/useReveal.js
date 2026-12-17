import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(prefersReducedMotion)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      {
        threshold: options.threshold || 0.12,
        rootMargin: options.rootMargin || '0px 0px -40px 0px',
      },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin])

  return [ref, visible]
}

export function useStaggerReveal(count, options = {}) {
  const [visibleSet, setVisibleSet] = useState(() =>
    prefersReducedMotion() ? new Set(Array.from({ length: count }, (_, i) => i)) : new Set(),
  )
  const refs = useRef([])

  useEffect(() => {
    if (prefersReducedMotion()) return
    const observers = []
    const timers = []
    const staggerDelay = options.staggerDelay || 100

    refs.current.forEach((el, index) => {
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const timerId = setTimeout(() => {
              setVisibleSet((prev) => new Set([...prev, index]))
            }, index * staggerDelay)
            timers.push(timerId)
            observer.unobserve(el)
          }
        },
        {
          threshold: options.threshold || 0.1,
          rootMargin: options.rootMargin || '0px 0px -30px 0px',
        },
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
      timers.forEach((id) => clearTimeout(id))
    }
  }, [count, options.staggerDelay, options.threshold, options.rootMargin])

  const setRef = (index) => (el) => {
    refs.current[index] = el
  }

  const isVisible = (index) => visibleSet.has(index)

  return { setRef, isVisible }
}
