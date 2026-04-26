import { useEffect } from 'react'
import confetti from 'canvas-confetti'

export default function ConfettiBurst({ active }) {
  useEffect(() => {
    if (!active) return

    const durationMs = 2400
    const end = Date.now() + durationMs

    const colors = ['#ff4fd8', '#8b5cff', '#42d4ff', '#ffffff']
    const tick = () => {
      confetti({
        particleCount: 50,
        startVelocity: 32,
        spread: 85,
        ticks: 160,
        origin: { x: Math.random(), y: Math.random() * 0.2 + 0.05 },
        colors,
      })

      if (Date.now() < end) {
        window.requestAnimationFrame(tick)
      }
    }

    tick()
  }, [active])

  return null
}

