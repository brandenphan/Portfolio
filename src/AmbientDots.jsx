import { useEffect, useRef } from 'react'

const MIN_LIFE = 14000
const MAX_LIFE = 24000
const STATIC_FRAME_TIME = 9000

const createDot = () => ({
  life: MIN_LIFE + Math.random() * (MAX_LIFE - MIN_LIFE),
  offset: Math.random(),
  x: Math.random(),
  y: Math.random(),
  size: Math.random(),
})

// Dots stay in place, mostly dim with a short, soft glow.
function placeTwinkle(dot, time) {
  const glow = (1 - Math.cos((dot.offset + (time * 3) / dot.life) * Math.PI * 2)) / 2

  return {
    x: dot.x,
    y: dot.y,
    radius: 0.7 + dot.size * 0.8,
    alpha: glow ** 2 * 0.9,
  }
}

// One dot on each line, passing back and forth between the boxes with a pause between trips.
function placeSignal(dot, time, index, points) {
  const elapsed = dot.offset + (time * 5) / dot.life
  const cycle = Math.floor(elapsed)
  const travel = Math.min((elapsed - cycle) / 0.6, 1)
  const eased = travel * travel * (3 - 2 * travel)
  const along = cycle % 2 === 0 ? eased : 1 - eased
  const point = points[index]

  return {
    x: 0.5 + (point.x / 100 - 0.5) * along,
    y: 0.5 + (point.y / 100 - 0.5) * along,
    radius: 2,
    alpha: travel < 1 ? 0.9 : 0,
  }
}

const VARIANTS = {
  twinkle: placeTwinkle,
  signal: placeSignal,
}

// Takes its colour from the CSS color of the canvas.
function AmbientDots({ variant, count, points, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const place = VARIANTS[variant]
    const dots = Array.from({ length: count }, createDot)

    let width = 0
    let height = 0
    let color = '#000'
    let frameId = null
    let isVisible = false

    const readColor = () => {
      color = getComputedStyle(canvas).color
    }

    const draw = (time) => {
      context.clearRect(0, 0, width, height)
      context.fillStyle = color

      dots.forEach((dot, index) => {
        const { x, y, radius, alpha } = place(dot, time, index, points)

        context.globalAlpha = alpha
        context.beginPath()
        context.arc(x * width, y * height, radius, 0, Math.PI * 2)
        context.fill()
      })
      context.globalAlpha = 1
    }

    const stop = () => {
      if (frameId !== null) cancelAnimationFrame(frameId)
      frameId = null
    }

    const loop = (time) => {
      draw(time)
      frameId = requestAnimationFrame(loop)
    }

    const sync = () => {
      stop()
      if (motionQuery.matches) {
        draw(STATIC_FRAME_TIME)
      } else if (isVisible) {
        frameId = requestAnimationFrame(loop)
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      sync()
    }

    const handleThemeChange = () => {
      readColor()
      if (motionQuery.matches) draw(STATIC_FRAME_TIME)
    }

    readColor()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Stop drawing while the hub is scrolled out of view.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      sync()
    })
    visibilityObserver.observe(canvas)

    const themeObserver = new MutationObserver(handleThemeChange)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    motionQuery.addEventListener('change', sync)

    return () => {
      stop()
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      themeObserver.disconnect()
      motionQuery.removeEventListener('change', sync)
    }
  }, [variant, count, points])

  return <canvas className={`ambient-dots ${className}`} ref={canvasRef} aria-hidden="true" />
}

export default AmbientDots
