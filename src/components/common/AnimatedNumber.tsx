import { useEffect, useRef, useState } from 'react'

type AnimatedNumberProps = {
  value: number
  suffix?: string
  className?: string
  duration?: number
}

const formatter = new Intl.NumberFormat('en-IN')

/**
 * Counts from 0 to `value` when it scrolls into view.
 * Replaces the old PureCounter markup, which did not restart after navigation.
 */
export function AnimatedNumber({
  value,
  suffix = '',
  className,
  duration = 1400,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }

    setDisplay(0)
    let frame = 0
    let started = false
    let finishTimer = 0

    const run = () => {
      if (started) return
      started = true
      const startTime = performance.now()

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(Math.round(value * eased))
        if (progress < 1) {
          frame = requestAnimationFrame(tick)
        }
      }

      frame = requestAnimationFrame(tick)
      // Safety net for reduced or paused animation frames.
      finishTimer = window.setTimeout(() => setDisplay(value), duration + 200)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )

    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      run()
    } else {
      observer.observe(node)
    }

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.clearTimeout(finishTimer)
    }
  }, [value, duration])

  return (
    <span ref={ref} className={className}>
      {formatter.format(display)}
      {suffix}
    </span>
  )
}
