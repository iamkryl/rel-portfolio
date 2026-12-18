import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const clients = [
  { file: 'c1', name: 'Joseph Sabello' },
  { file: 'c2', name: 'Allison Walsh' },
  { file: 'c3', name: 'Kenny Chao' },
  { file: 'c4', name: 'Aaron Umba' },
  { file: 'c6', name: 'Weilun Zhao' },
  { file: 'c7', name: 'ICON' },
  { file: 'c8', name: 'Angelica Jhane' },
  { file: 'c9', name: 'thesabercompany' },
  { file: 'c10', name: 'Mens Best Basics' },
  { file: 'c11', name: 'Market Street Prod' },
  { file: 'c12', name: 'Kuya Jerry' },
  { file: 'c13', name: 'Whiteglove' },
]

export default function ClientsRow() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const update = useCallback(() => {
    const t = trackRef.current
    if (!t) return
    setCanPrev(t.scrollLeft > 4)
    setCanNext(t.scrollLeft + t.clientWidth < t.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const slide = (dir: number) => {
    const t = trackRef.current
    if (!t) return
    t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="clients-wrap">
      <p className="clients-label">TRUSTED BY CREATORS &amp; BRANDS</p>
      <div className="clients-carousel">
        <button
          type="button"
          className="clients-nav clients-prev"
          aria-label="Previous clients"
          onClick={() => slide(-1)}
          style={{ opacity: canPrev ? 1 : 0, pointerEvents: canPrev ? 'auto' : 'none' }}
        >
          <ChevronLeft size={20} />
        </button>

        <div className="clients-row" ref={trackRef} onScroll={update}>
          {clients.map((c, i) => (
            <div
              className="clients-orb"
              key={c.file}
              tabIndex={0}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <img
                src={`/clients/${c.file}.jpg`}
                alt={c.name}
                loading="lazy"
                onLoad={update}
                onError={(e) =>
                  ((e.currentTarget.parentElement as HTMLElement).style.display = 'none')
                }
              />
              <span className="clients-name">{c.name}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="clients-nav clients-next"
          aria-label="Next clients"
          onClick={() => slide(1)}
          style={{ opacity: canNext ? 1 : 0, pointerEvents: canNext ? 'auto' : 'none' }}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}