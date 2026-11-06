import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { works } from '../data/videos'

export default function WorkCategory() {
  const { category = '' } = useParams()
  const collection = works[category as keyof typeof works] ?? works.others
  const total = collection.videos.length
  const [active, setActive] = useState<number | null>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setActive(null)
  }, [category])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a === null ? a : (a + 1) % total))
      if (e.key === 'ArrowLeft') setActive((a) => (a === null ? a : (a - 1 + total) % total))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [total])

  useEffect(() => {
    document.body.style.overflow = active !== null ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [active])

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const cursor = cursorRef.current
    const spot = spotRef.current
    if (!cursor || !spot) return
    let tx = -100, ty = -100, x = -100, y = -100, sx = -100, sy = -100, raf = 0

    const loop = () => {
      x += (tx - x) * 0.3
      y += (ty - y) * 0.3
      sx += (tx - sx) * 0.08
      sy += (ty - sy) * 0.08
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
      spot.style.transform = `translate3d(${sx}px, ${sy}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (!cursor.dataset.ready) {
        x = sx = tx
        y = sy = ty
        cursor.dataset.ready = '1'
        spot.dataset.ready = '1'
      }
      const el = e.target as Element
      const card = el.closest<HTMLElement>('.cat-card')
      cursor.dataset.state = card ? 'card' : el.closest('a, button') ? 'link' : 'default'
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
    }
    const onDown = () => { cursor.dataset.down = '1' }
    const onUp = () => { delete cursor.dataset.down }
    const onLeave = () => { delete cursor.dataset.ready; delete spot.dataset.ready }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  const go = (dir: number) => setActive((a) => (a === null ? a : (a + dir + total) % total))

  return (
    <main className="cat-page">
      <div className="cat-spot" ref={spotRef} aria-hidden="true" />
      <div className="cat-cursor" ref={cursorRef} aria-hidden="true"><div className="cat-cursor-dot"><span className="cat-cursor-label">Play</span></div></div>
      <header className="cat-bar glass">
        <Link to="/#works" className="cat-back"><ArrowLeft size={15} /> Works</Link>
        <h1>{collection.title}</h1>
        <span className="cat-count">{total} {total === 1 ? 'video' : 'videos'}</span>
      </header>

      {total === 0 ? (
        <div className="cat-empty glass">New work coming soon.</div>
      ) : (
        <section className={`cat-grid ${collection.orientation}`} aria-label={`${collection.title} projects`}>
          {collection.videos.map((item, index) => (
            <button
              type="button"
              className="cat-card glass"
              key={item.src}
              style={{ '--i': index } as CSSProperties}
              onClick={() => setActive(index)}
            >
              <div className="cat-thumb">
                <video
                  src={`${item.src}#t=0.5`}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onMouseEnter={(e) => { e.currentTarget.play().catch(() => {}) }}
                  onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0.5 }}
                />
                <span className="cat-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="cat-play"><Play size={16} fill="currentColor" /></span>
              </div>
              <div className="cat-meta">
                <strong>{item.title}</strong>
                <ArrowUpRight size={16} />
              </div>
            </button>
          ))}
        </section>
      )}

      <footer className="cat-footer glass" id="contact">
        <span>Have a project in mind?</span>
        <a href="mailto:karylleamad1@gmail.com">karylleamad1@gmail.com <ArrowUpRight size={15} /></a>
      </footer>

      {active !== null && (
        <div className="cat-lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <button type="button" className="cat-lb-btn cat-lb-close glass" aria-label="Close video" onClick={() => setActive(null)}>
            <X size={20} />
          </button>
          {total > 1 && (
            <>
              <button type="button" className="cat-lb-btn cat-lb-prev glass" aria-label="Previous video" onClick={(e) => { e.stopPropagation(); go(-1) }}>
                <ChevronLeft size={22} />
              </button>
              <button type="button" className="cat-lb-btn cat-lb-next glass" aria-label="Next video" onClick={(e) => { e.stopPropagation(); go(1) }}>
                <ChevronRight size={22} />
              </button>
            </>
          )}
          <video
            key={collection.videos[active].src}
            src={collection.videos[active].src}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
          />
          <span className="cat-lb-count glass">{collection.videos[active].title} · {active + 1} / {total}</span>
        </div>
      )}
    </main>
  )
}