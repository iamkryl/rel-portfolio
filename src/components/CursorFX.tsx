import { useEffect, useRef } from 'react'

const HOT = 'a, button, input, textarea, select, video, [role="button"], .clients-orb, .yt-card'

export default function CursorFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // touch devices keep the normal behavior
    if (window.matchMedia('(hover: none)').matches) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const canvas = canvasRef.current!
    const ring = ringRef.current!
    const dot = dotRef.current!
    const ctx = canvas.getContext('2d')!
    const root = document.documentElement
    root.classList.add('fx-active')

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const mouse = { x: -200, y: -200 }
    const ringPos = { x: -200, y: -200 }
    const trail: { x: number; y: number; t: number }[] = []
    const LIFE = 500
    let seen = false
    let raf = 0

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!seen) {
        seen = true
        ringPos.x = mouse.x
        ringPos.y = mouse.y
        root.classList.add('fx-seen')
      }
      trail.push({ x: mouse.x, y: mouse.y, t: performance.now() })
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
      const el = e.target as Element | null
      ring.classList.toggle('is-hot', !!el?.closest?.(HOT))
    }
    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')
    const onLeave = () => root.classList.remove('fx-seen')
    const onEnter = () => { if (seen) root.classList.add('fx-seen') }

    const tick = (now: number) => {
      ringPos.x += (mouse.x - ringPos.x) * 0.18
      ringPos.y += (mouse.y - ringPos.y) * 0.18
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      while (trail.length && now - trail[0].t > LIFE) trail.shift()

      if (!reduce && trail.length > 1) {
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.shadowColor = 'rgba(55,129,252,.9)'
        ctx.shadowBlur = 14
        for (let i = 1; i < trail.length; i++) {
          const a = trail[i - 1]
          const b = trail[i]
          const life = 1 - (now - b.t) / LIFE
          ctx.strokeStyle = `rgba(127,159,240,${life * 0.8})`
          ctx.lineWidth = 1 + life * 5
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      root.classList.remove('fx-active', 'fx-seen')
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="fx-canvas" aria-hidden="true" />
      <div ref={ringRef} className="fx-ring" aria-hidden="true"><span /></div>
      <div ref={dotRef} className="fx-dot" aria-hidden="true" />
    </>
  )
}