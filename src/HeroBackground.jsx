import { useEffect, useRef } from 'react'

const WAVE_SPEED = 0.0007
const ALPHA_LEVELS = 6
const RESTING_ALPHA = 0.09
const PEAK_ALPHA = 0.42
const STATIC_FRAME_TIME = 4000

function HeroBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    let width = 0
    let height = 0
    let dots = []
    let colors = { base: '#000', accent: '#000' }
    let frameId = null
    let isVisible = true

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement)
      colors = {
        base: styles.getPropertyValue('--color-ink').trim(),
        accent: styles.getPropertyValue('--color-accent').trim(),
      }
    }

    const draw = (time) => {
      const paths = Array.from({ length: ALPHA_LEVELS }, () => new Path2D())
      const clock = time * WAVE_SPEED

      for (const [dotX, dotY] of dots) {
        const drift = Math.sin(dotY * 0.006 + clock * 0.4) * 1.6
        const wave = (Math.sin(dotX * 0.008 + dotY * 0.003 - clock + drift) + 1) / 2
        const intensity = wave ** 3
        const radius = 1 + intensity * 1.2
        const level = Math.min(Math.floor(intensity * ALPHA_LEVELS), ALPHA_LEVELS - 1)
        paths[level].moveTo(dotX + radius, dotY)
        paths[level].arc(dotX, dotY, radius, 0, Math.PI * 2)
      }

      context.clearRect(0, 0, width, height)
      paths.forEach((path, level) => {
        context.fillStyle = level === 0 ? colors.base : colors.accent
        context.globalAlpha =
          level === 0 ? RESTING_ALPHA : RESTING_ALPHA + (level / (ALPHA_LEVELS - 1)) * (PEAK_ALPHA - RESTING_ALPHA)
        context.fill(path)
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

      const spacing = width < 700 ? 24 : 30
      dots = []
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          dots.push([x, y])
        }
      }
      sync()
    }

    const handleThemeChange = () => {
      readColors()
      if (motionQuery.matches) draw(STATIC_FRAME_TIME)
    }

    readColors()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Stop drawing while the hero is scrolled out of view.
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
  }, [])

  return <canvas className="hero__canvas" ref={canvasRef} aria-hidden="true" />
}

export default HeroBackground
