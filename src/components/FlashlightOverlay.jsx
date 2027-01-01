import { useEffect, useRef, useState } from 'react'

/**
 * Interactive cursor-following flashlight layer with a warm high-contrast
 * beam and procedural fire-burn ember glow scoped to its parent container.
 * - "hero" variant casts a high-contrast shadow veil around the edges while
 *   opening a warm tungsten/ember spotlight with flickering fire-burn sparks.
 * - "ambient" variant adds a warm directional firelight sheen without dimming
 *   surrounding text, suited for long-form work/contact sections.
 */
export default function FlashlightOverlay({
  active = true,
  variant = 'hero',
  radius = 340,
}) {
  const overlayRef = useRef(null)
  const glowRef = useRef(null)
  const emberCanvasRef = useRef(null)
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-theme') === 'light'
      ? 'light'
      : 'dark'
  )

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const next =
        document.documentElement.getAttribute('data-theme') === 'light'
          ? 'light'
          : 'dark'
      setTheme(next)
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return
    const overlayEl = overlayRef.current
    const glowEl = glowRef.current
    const canvas = emberCanvasRef.current
    const host = overlayEl?.parentElement
    if (!overlayEl || !host) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const rect0 = host.getBoundingClientRect()
    const defaultX = rect0.width * 0.42
    const defaultY = rect0.height * 0.4

    const pos = {
      tx: defaultX,
      ty: defaultY,
      x: defaultX,
      y: defaultY,
      vx: 0,
      vy: 0,
      hasMoved: false,
    }

    const applyVars = (x, y, flickerScale = 1) => {
      const fx = `${x.toFixed(1)}px`
      const fy = `${y.toFixed(1)}px`
      const fr = `${(radius * flickerScale).toFixed(1)}px`
      overlayEl.style.setProperty('--fx', fx)
      overlayEl.style.setProperty('--fy', fy)
      overlayEl.style.setProperty('--fr', fr)
      if (glowEl) {
        glowEl.style.setProperty('--fx', fx)
        glowEl.style.setProperty('--fy', fy)
        glowEl.style.setProperty('--fr', fr)
      }
    }

    applyVars(pos.x, pos.y, 1)

    let ctx = null
    let cssW = 0
    let cssH = 0
    const embers = []
    const MAX_EMBERS = 75

    const sizeCanvas = () => {
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cssW = host.clientWidth
      cssH = host.clientHeight
      canvas.width = cssW * dpr
      canvas.height = cssH * dpr
      ctx = canvas.getContext('2d')
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    if (variant === 'hero' && canvas && !reducedMotion) {
      sizeCanvas()
    }

    const spawnEmber = (originX, originY, boost = 1) => {
      if (embers.length >= MAX_EMBERS) return
      const angle = Math.random() * Math.PI * 2
      const spread = (Math.random() ** 0.7) * 58
      embers.push({
        x: originX + Math.cos(angle) * spread,
        y: originY + Math.sin(angle) * spread * 0.75,
        vx: (Math.random() - 0.5) * 0.85 * boost,
        vy: -(0.65 + Math.random() * 1.45) * boost,
        life: 0,
        maxLife: 28 + Math.random() * 38,
        size: 1.2 + Math.random() * 2.6,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleFreq: 0.08 + Math.random() * 0.1,
      })
    }

    const updateTarget = (clientX, clientY) => {
      const rect = host.getBoundingClientRect()
      const nextX = Math.max(
        -radius * 0.35,
        Math.min(rect.width + radius * 0.35, clientX - rect.left)
      )
      const nextY = Math.max(
        -radius * 0.35,
        Math.min(rect.height + radius * 0.35, clientY - rect.top)
      )
      pos.hasMoved = true
      pos.tx = nextX
      pos.ty = nextY

      if (reducedMotion) {
        pos.x = pos.tx
        pos.y = pos.ty
        applyVars(pos.x, pos.y, 1)
      } else if (
        variant === 'hero' &&
        nextX >= 0 &&
        nextX <= rect.width &&
        nextY >= 0 &&
        nextY <= rect.height
      ) {
        spawnEmber(pos.x, pos.y, 1.2)
      }
    }

    const handlePointerMove = (e) => updateTarget(e.clientX, e.clientY)
    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updateTarget(e.touches[0].clientX, e.touches[0].clientY)
      }
    }

    const handleResize = () => {
      if (variant === 'hero' && canvas && !reducedMotion) {
        sizeCanvas()
      }
      if (pos.hasMoved) return
      const rect = host.getBoundingClientRect()
      pos.tx = rect.width * 0.42
      pos.ty = rect.height * 0.4
      pos.x = pos.tx
      pos.y = pos.ty
      applyVars(pos.x, pos.y, 1)
    }

    let rafId = 0
    let frame = 0
    const isDarkTheme = () =>
      document.documentElement.getAttribute('data-theme') !== 'light'

    const tick = () => {
      frame += 1
      if (!reducedMotion) {
        const prevX = pos.x
        const prevY = pos.y
        pos.x += (pos.tx - pos.x) * 0.16
        pos.y += (pos.ty - pos.y) * 0.16
        pos.vx = pos.x - prevX
        pos.vy = pos.y - prevY

        // Organic fire-burn flicker breathing on beam radius
        const t = frame * 0.075
        const flicker =
          1 + Math.sin(t) * 0.022 + Math.sin(t * 2.3 + 1.1) * 0.014
        applyVars(pos.x, pos.y, flicker)

        if (variant === 'hero' && ctx && cssW > 0 && cssH > 0) {
          ctx.clearRect(0, 0, cssW, cssH)
          const speed = Math.hypot(pos.vx, pos.vy)
          const ambientChance = speed > 1.2 ? 0.85 : 0.32
          if (Math.random() < ambientChance) {
            spawnEmber(pos.x, pos.y, speed > 4 ? 1.35 : 0.95)
          }

          const dark = isDarkTheme()
          ctx.save()
          ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over'

          for (let i = embers.length - 1; i >= 0; i--) {
            const p = embers[i]
            p.life += 1
            if (p.life >= p.maxLife) {
              embers.splice(i, 1)
              continue
            }

            const progress = p.life / p.maxLife
            p.wobblePhase += p.wobbleFreq
            p.x += p.vx + Math.sin(p.wobblePhase) * 0.42
            p.y += p.vy
            p.vy *= 0.992

            const alpha = (1 - progress) * (dark ? 0.85 : 0.72)
            const r = p.size * (1 - progress * 0.55)

            // Blackbody fire-burn ramp: white-gold -> burnt orange -> deep ember
            let color
            if (progress < 0.28) {
              color = dark
                ? `rgba(255, 226, 150, ${alpha})`
                : `rgba(255, 165, 35, ${alpha})`
            } else if (progress < 0.65) {
              color = dark
                ? `rgba(255, 105, 0, ${alpha})`
                : `rgba(217, 72, 15, ${alpha})`
            } else {
              color = dark
                ? `rgba(210, 40, 12, ${alpha * 0.9})`
                : `rgba(145, 28, 10, ${alpha * 0.85})`
            }

            ctx.beginPath()
            ctx.arc(p.x, p.y, Math.max(0.4, r), 0, Math.PI * 2)
            ctx.fillStyle = color
            ctx.shadowBlur = dark ? 10 : 4
            ctx.shadowColor = dark
              ? 'rgba(255, 105, 0, 0.85)'
              : 'rgba(194, 65, 12, 0.45)'
            ctx.fill()
          }
          ctx.restore()
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('resize', handleResize)
    }
  }, [active, radius, variant])

  const isDark = theme === 'dark'

  const heroVeilBackground = isDark
    ? `radial-gradient(circle var(--fr, ${radius}px) at var(--fx, 42%) var(--fy, 40%),
        rgba(8, 6, 5, 0) 0%,
        rgba(8, 6, 5, 0.08) 32%,
        rgba(8, 6, 5, 0.62) 64%,
        rgba(6, 5, 5, 0.86) 100%)`
    : `radial-gradient(circle var(--fr, ${radius}px) at var(--fx, 42%) var(--fy, 40%),
        rgba(38, 16, 8, 0) 0%,
        rgba(38, 16, 8, 0.06) 36%,
        rgba(38, 16, 8, 0.38) 68%,
        rgba(32, 12, 6, 0.58) 100%)`

  const coreGlowBackground = isDark
    ? `radial-gradient(circle calc(var(--fr, ${radius}px) * 0.92) at var(--fx, 42%) var(--fy, 40%),
        rgba(255, 224, 150, 0.20) 0%,
        rgba(255, 118, 20, 0.19) 28%,
        rgba(218, 48, 12, 0.11) 56%,
        rgba(120, 20, 4, 0.04) 76%,
        transparent 90%)`
    : `radial-gradient(circle calc(var(--fr, ${radius}px) * 0.92) at var(--fx, 42%) var(--fy, 40%),
        rgba(255, 185, 65, 0.22) 0%,
        rgba(234, 88, 12, 0.17) 32%,
        rgba(165, 34, 10, 0.10) 60%,
        transparent 85%)`

  const ambientBackground = isDark
    ? `radial-gradient(circle var(--fr, ${radius}px) at var(--fx, 42%) var(--fy, 40%),
        rgba(255, 198, 110, 0.13) 0%,
        rgba(255, 105, 0, 0.11) 34%,
        rgba(205, 42, 10, 0.05) 62%,
        transparent 82%)`
    : `radial-gradient(circle var(--fr, ${radius}px) at var(--fx, 42%) var(--fy, 40%),
        rgba(255, 170, 50, 0.15) 0%,
        rgba(194, 65, 12, 0.11) 36%,
        rgba(145, 28, 10, 0.05) 64%,
        transparent 84%)`

  return (
    <>
      <div
        ref={overlayRef}
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          variant === 'hero' ? 'z-20' : 'z-[5]'
        } ${active ? 'opacity-100' : 'opacity-0'}`}
        style={{
          background: variant === 'hero' ? heroVeilBackground : ambientBackground,
        }}
      />
      {variant === 'hero' && (
        <>
          <div
            ref={glowRef}
            aria-hidden="true"
            className={`absolute inset-0 pointer-events-none z-[1] transition-opacity duration-500 ${
              active ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background: coreGlowBackground,
            }}
          />
          <canvas
            ref={emberCanvasRef}
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full pointer-events-none z-[15] transition-opacity duration-500 ${
              active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      )}
    </>
  )
}
