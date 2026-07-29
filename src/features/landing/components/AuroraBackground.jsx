import { useEffect, useRef } from 'react'

/**
 * Full-viewport canvas aurora with cursor-following light. Runs its own
 * rAF loop, so it's isolated in its own component to keep re-renders of
 * the rest of the hero (mouse position, hover state) from ever touching
 * canvas draw code, and vice versa.
 *
 * Respects prefers-reduced-motion by skipping the animation loop entirely
 * and painting a single static gradient frame instead.
 */
export default function AuroraBackground({ mouseX = 0, mouseY = 0 }) {
  const canvasRef = useRef(null)
  const mouseXRef = useRef(mouseX)
  const mouseYRef = useRef(mouseY)

  useEffect(() => {
    mouseXRef.current = mouseX
    mouseYRef.current = mouseY
  }, [mouseX, mouseY])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = window.innerWidth
    let height = window.innerHeight
    canvas.width = width
    canvas.height = height

    let time = 0
    let frameId
    const beams = Array.from({ length: 4 }, (_, i) => ({
      angle: (i * Math.PI) / 2,
      x: width / 2,
      y: height / 3,
      width: 400 + i * 150,
      height: height * 2,
      speed: 0.5 + i * 0.1,
    }))

    const drawFrame = () => {
      time += reduceMotion ? 0 : 0.002

      ctx.fillStyle = 'rgba(10, 14, 39, 1)'
      ctx.fillRect(0, 0, width, height)

      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0, 'rgba(124, 58, 237, 0.08)')
      gradient.addColorStop(0.4, 'rgba(6, 182, 212, 0.04)')
      gradient.addColorStop(1, 'rgba(236, 72, 153, 0.08)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      beams.forEach((beam, i) => {
        const rotatedAngle = beam.angle + Math.sin(time * beam.speed) * 0.3

        ctx.save()
        ctx.translate(beam.x, beam.y)
        ctx.rotate(rotatedAngle)

        const beamGradient = ctx.createLinearGradient(0, 0, 0, beam.height)
        beamGradient.addColorStop(0, `rgba(124, 58, 237, ${0.1 + Math.sin(time * beam.speed + i) * 0.08})`)
        beamGradient.addColorStop(0.5, `rgba(6, 182, 212, ${0.05 + Math.sin(time * beam.speed + i * 2) * 0.04})`)
        beamGradient.addColorStop(1, 'rgba(6, 182, 212, 0)')

        ctx.fillStyle = beamGradient
        ctx.fillRect(-beam.width / 2, -beam.height / 2, beam.width, beam.height)
        ctx.restore()
      })

      const cursorX = mouseXRef.current || width / 2
      const cursorY = mouseYRef.current || height / 3
      const radialGradient = ctx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, 500)
      radialGradient.addColorStop(0, 'rgba(124, 58, 237, 0.03)')
      radialGradient.addColorStop(1, 'rgba(124, 58, 237, 0)')
      ctx.fillStyle = radialGradient
      ctx.fillRect(0, 0, width, height)

      if (!reduceMotion) {
        frameId = requestAnimationFrame(drawFrame)
      }
    }

    drawFrame()

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      beams.forEach((beam) => {
        beam.x = width / 2
        beam.y = height / 3
        beam.height = height * 2
      })
      if (reduceMotion) drawFrame()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 pointer-events-none" />
}
